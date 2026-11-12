import ytdlp from "yt-dlp-exec";
import historyModel from "../model/history.model.js";
import { spawn } from "child_process";
// Helper: Seconds to MM:SS
const formatDuration = (s) => {
    if (!s || isNaN(s)) return "0:00";
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

// Helper: Get exact file size via HTTP HEAD if yt-dlp fails
const getExactFileSizeInfo = async (url, ytDlpSize) => {
    if (ytDlpSize) {
        return (ytDlpSize / (1024 * 1024)).toFixed(1) + " MB";
    }
    if (!url) return "Unknown";
    try {
        // fetch headers from CDN
        const response = await fetch(url, { method: "HEAD" });
        const len = response.headers.get("content-length");
        if (len) {
            return (Number(len) / (1024 * 1024)).toFixed(1) + " MB";
        }
    } catch (e) {
        // ignore error
    }
    return "Unknown";
};

export const downloadVideoController = async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: "URL is required" });

    if (url.includes("youtube.com") || url.includes("youtu.be")) {
        return res.status(400).json({ success: false, message: "YouTube links are currently not supported." });
    }

    try {
        const info = await ytdlp(url, {
            dumpSingleJson: true,
            noCheckCertificates: true,
            noWarnings: true,
            addHeader: ["user-agent:Mozilla/5.0 (Windows NT 10.0; Win64; x64)"],
        });

        // Sabse best audio format CDN URL nikalo
        const bestAudioFormat = info.formats
            .filter(f => f.acodec !== 'none' && f.vcodec === 'none')
            .sort((a, b) => (b.abr || 0) - (a.abr || 0))[0];

        // Saare video formats nikalo, deduplicate by height
        const seen = new Set();
        const formatPromises = info.formats
            .filter(f => f.vcodec && f.vcodec !== 'none' && f.height)
            .sort((a, b) => (b.height || 0) - (a.height || 0))
            .filter(f => {
                if (seen.has(f.height)) return false;
                seen.add(f.height);
                return true;
            })
            .map(async f => {
                const finalSizeStr = await getExactFileSizeInfo(f.url, f.filesize || f.filesize_approx);

                return {
                    formatId: f.format_id,
                    extension: "mp4",
                    quality: f.height ? `${f.height}p` : "Unknown",
                    height: f.height,
                    hasAudio: true,
                    fileSize: finalSizeStr,
                    videoUrl: f.url,
                    audioUrl: bestAudioFormat?.url || null,
                };
            });

        const formats = await Promise.all(formatPromises);

        const videoData = {
            title: info.title,
            thumbnail: info.thumbnail,
            duration: formatDuration(info.duration),
            platform: info.extractor || "unknown",
            formats,
        };

        if (req.user) {
            const history = new historyModel({
                userId: req.user._id,
                videoUrl: url,
                title: info.title,
                thumbnail: info.thumbnail,
                platform: info.extractor || "unknown",
                duration: info.duration,
                quality: formats[0]?.quality || "Unknown",
                fileSize: formats[0]?.fileSize || "Unknown",
                downloadUrl: url,
            });
            await history.save();
        }

        return res.status(200).json({ success: true, data: videoData });
    } catch (err) {
        console.error("downloadVideoController error:", err);
        return res.status(500).json({ success: false, message: "Failed to fetch formats" });
    }
};


export const streamVideoController = async (req, res) => {
    // vurl = direct CDN video URL
    // aurl = direct CDN audio URL
    // title = filename
    const { vurl, aurl, title } = req.query;

    if (!vurl) return res.status(400).send("No video URL provided");

    const cleanTitle = title ? title.replace(/[^\w\s-]/gi, '').trim() : 'video';

    res.setHeader('Content-Disposition', `attachment; filename="${cleanTitle}.mp4"`);
    res.setHeader('Content-Type', 'video/mp4');

    try {
        let ffmpegArgs;

        if (aurl) {
            // ✅ Audio + Video dono hain → ffmpeg se merge karo
            // Fragmented mp4 (frag_keyframe+empty_moov) use karo taaki stdout pe pipe ho sake
            ffmpegArgs = [
                "-y",
                "-i", vurl,                   // Video CDN URL
                "-i", aurl,                   // Audio CDN URL
                "-c:v", "copy",               // Video re-encode mat karo (fast)
                "-c:a", "aac",                // Audio ko AAC mein encode karo
                "-movflags", "frag_keyframe+empty_moov+default_base_moof",  // Streamable mp4
                "-f", "mp4",
                "pipe:1"                      // stdout pe output
            ];
        } else {
            // No audio URL: sirf video stream karo as-is
            ffmpegArgs = [
                "-y",
                "-i", vurl,
                "-c", "copy",
                "-movflags", "frag_keyframe+empty_moov+default_base_moof",
                "-f", "mp4",
                "pipe:1"
            ];
        }

        console.log(`[stream] ffmpeg merge starting with audio: ${!!aurl}`);

        const proc = spawn("ffmpeg", ffmpegArgs, { stdio: ['ignore', 'pipe', 'pipe'] });

        // ffmpeg stdout → HTTP response
        proc.stdout.pipe(res);

        proc.stderr.on("data", (data) => {
            // ffmpeg stderr mein progress info hoti hai, dev pe useful
            const msg = data.toString().trim();
            if (msg) console.log("[ffmpeg]", msg.substring(0, 120));
        });

        proc.on("error", (err) => {
            console.error("[ffmpeg spawn error]", err);
            if (!res.headersSent) res.status(500).send("ffmpeg not found or error");
        });

        proc.on("close", (code) => {
            console.log(`[stream] ffmpeg exited with code ${code}`);
            if (!res.writableEnded) res.end();
        });

        // Client disconnect hone par ffmpeg kill karo
        req.on("close", () => {
            console.log("[stream] Client disconnected, killing ffmpeg");
            proc.kill("SIGTERM");
        });

    } catch (err) {
        console.error("streamVideoController error:", err);
        if (!res.headersSent) res.status(500).send("Error streaming video");
    }
};
