import React, { useEffect, useState } from "react";
import axios from "axios";
import { downloadVideo } from "../service/api.service";
import HomeNav from "../components/NavBar/HomeNav";
import PreviewSection from "../components/Preview/PreviewSection";

const Home = () => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [video, setVideo] = useState(null);
  const [selectedFormat, setSelectedFormat] = useState(null);

  //============================= Dark Mode Start ===========================================
  const [darkMode, setDarkMode] = useState(() => {
    const saveTheme = localStorage.getItem("theme");
    return saveTheme ? saveTheme === "dark" : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
  //============================= Dark Mode End ===========================================

  const handleFetchPreview = async () => {
    if (!url.trim()) return setError("Please paste a valid video URL");
    try {
      setLoading(true);
      setError("");
      setVideo(null);
      setSelectedFormat(null);

      const result = await downloadVideo(url);
      console.log(result.data);
      if (result.success) {
        // Saare formats already high→low quality sorted hain (server pe)
        const formats = result.data.formats;
        setVideo({ ...result.data, formats });
        setSelectedFormat(formats[0]); // Default: highest quality (with audio ✅)
      } else {
        setError(result.message || "Failed to fetch video details");
      }
    } catch (err) {
      setError("Video not found or URL is invalid.");
    } finally {
      setLoading(false);
    }
  };

  const triggerDirectDownload = () => {
    if (!selectedFormat || !video) return;
    // vurl = direct video CDN URL, aurl = direct audio CDN URL
    // Server pe ffmpeg dono ko merge karke sound ke saath mp4 banega ✅
    let streamUrl = `http://localhost:3000/api/video/stream?vurl=${encodeURIComponent(selectedFormat.videoUrl)}&title=${encodeURIComponent(video.title)}`;
    if (selectedFormat.audioUrl) {
      streamUrl += `&aurl=${encodeURIComponent(selectedFormat.audioUrl)}`;
    }
    window.location.assign(streamUrl);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-[#111111] text-[#EDEDED]" : "bg-[#F3F4F4  ] text-[#0F172A]"} font-sans pb-20`}
    >
      {/* Navbar */}
      <HomeNav darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Hero Header */}
      <div className="text-center mt-10 sm:mt-15 px-4 transition-colors duration-500 relative">
        {/* Subtle decorative glow */}
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-32 blur-[80px] -z-10 transition-opacity duration-1000 ${darkMode ? "bg-[#FF2E63]/20 opacity-100" : "bg-[#10B981]/20 opacity-70"}`}
        ></div>

        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold mb-4 border transition-colors ${darkMode ? "bg-[#1F1F1F] border-[#333333] text-[#A1A1AA]" : "bg-white border-gray-200 text-[#52525B] shadow-sm"}`}
        >
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span> 1000+
          Platforms Supported
        </div>

        <h2
          className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter leading-[1.1] ${darkMode ? "text-[#FFFFFF]" : "text-[#18181B]"}`}
        >
          Universal Video <br className="hidden sm:block" />{" "}
          <span
            className={`text-transparent bg-clip-text bg-linear-to-r ${darkMode ? "from-[#FF2E63] to-[#FF8A00]" : "from-[#059669] to-[#10B981]"}`}
          >
            Downloader
          </span>
        </h2>
        <p
          className={`mt-5 max-w-sm sm:max-w-xl mx-auto text-sm sm:text-base font-medium leading-relaxed ${darkMode ? "text-[#A1A1AA]" : "text-[#52525B]"}`}
        >
          Download videos, audio, and high-resolution thumbnails instantly. Drop
          your link below to get started.
        </p>
      </div>

      {/* Input Section - Command Bar Style */}
      <div className="max-w-2xl mx-auto mt-8 sm:mt-10 px-4 relative z-10">
        <div
          className={`flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 rounded-xl sm:rounded-2xl border shadow-xl transition-all duration-500 focus-within:ring-4 ${darkMode ? "bg-[#1F1F1F]/80 backdrop-blur-sm border-[#333333] shadow-black/50 focus-within:ring-[#FF2E63]/20 focus-within:border-[#444]" : "bg-white border-gray-200/80 shadow-gray-200/50 focus-within:ring-[#10B981]/20 focus-within:border-[#10B981]/40"}`}
        >
          <div
            className={`pl-4 pr-2 hidden sm:block ${darkMode ? "text-gray-400" : "text-[#A1A1AA]"}`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          </div>
          <input
            className={`flex-1 outline-none px-4 py-3 sm:py-3.5 text-sm font-medium bg-transparent transition-colors ${darkMode ? "text-[#EDEDED] placeholder-[#71717A]" : "text-[#0F172A] placeholder-gray-400"}`}
            placeholder="Paste media link here (e.g. YouTube, Twitter, TikTok...)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFetchPreview()}
          />
          <button
            onClick={handleFetchPreview}
            disabled={loading}
            className={`mt-2 sm:mt-0 w-full sm:w-auto text-white px-6 py-3 rounded-lg sm:rounded-xl font-semibold text-sm transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${darkMode ? "bg-[#DA0037] hover:bg-[#E11D48]" : "bg-[#059669] hover:bg-[#047857]"}`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>{" "}
                Analyzing
              </>
            ) : (
              "Process Link"
            )}
          </button>
        </div>
        {error && (
          <p
            className={`text-xs mt-3 ml-2 font-medium flex items-center gap-1.5 ${darkMode ? "text-[#F43F5E]" : "text-[#E11D48]"}`}
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>{" "}
            {error}
          </p>
        )}
      </div>

      {video && (
        <PreviewSection
          video={video}
          selectedFormat={selectedFormat}
          setSelectedFormat={setSelectedFormat}
          triggerDirectDownload={triggerDirectDownload}
          darkMode={darkMode}
        />
      )}
    </div>
  );
};

export default Home;
