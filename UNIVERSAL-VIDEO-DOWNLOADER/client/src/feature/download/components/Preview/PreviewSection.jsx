import React from 'react';

const PreviewSection = ({ video, selectedFormat, setSelectedFormat, triggerDirectDownload, darkMode }) => {
  return (
    <div className="max-w-5xl mx-auto mt-10 lg:mt-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Left: Preview Card */}
        <div className={`lg:col-span-2 rounded-xl p-5 md:p-6 shadow-sm border flex flex-col sm:flex-row gap-5 md:gap-6 transition-colors duration-500 ${darkMode ? 'bg-[#1F1F1F] border-[#333333]' : 'bg-white border-gray-200'}`}>
          <div className="w-full sm:w-64 md:w-72 shrink-0">
            <div className="relative rounded-lg overflow-hidden border border-black/10 aspect-video bg-black/90">
              <img src={video.thumbnail} className="w-full h-full object-cover opacity-90" alt="thumbnail" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-white/10">
                  <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-10 border-l-white border-b-[6px] border-b-transparent ml-1"></div>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-[10px] font-medium px-1.5 py-0.5 rounded shadow-sm">{video.duration}</div>
            </div>
            
            {/* Metadata Badges */}
            <div className="mt-3 flex flex-wrap gap-2">
               <span className={`text-[10px] px-2 py-0.5 rounded font-semibold border ${darkMode ? 'bg-[#333333] text-[#EDEDED] border-[#444444]' : 'bg-gray-100 text-[#52525B] border-gray-200'}`}>{video.platform}</span>
               <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${darkMode ? 'bg-[#DA0037]/10 text-[#DA0037] border-[#DA0037]/20' : 'bg-[#059669]/10 text-[#059669] border-[#059669]/20'}`}>4K Ready</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div className="mb-4 sm:mb-0">
              <h3 className={`text-lg sm:text-xl font-bold tracking-tight leading-snug line-clamp-3 mb-2 transition-colors ${darkMode ? 'text-[#EDEDED]' : 'text-[#18181B]'}`}>{video.title}</h3>
              <div className={`inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1.5 rounded-md border ${darkMode ? 'bg-[#282828] border-[#333333] text-[#A1A1AA]' : 'bg-gray-50 border-gray-200 text-[#52525B]'}`}>
                 Quality: <span className={`font-semibold ${darkMode ? 'text-[#FF2E63]' : 'text-[#059669]'}`}>{selectedFormat?.quality}</span>
                 <div className={`w-px h-3 ${darkMode ? 'bg-[#444444]' : 'bg-gray-300'}`}></div>
                 Size: <span className={`font-semibold ${darkMode ? 'text-[#EDEDED]' : 'text-[#18181B]'}`}>{selectedFormat?.fileSize}</span>
              </div>
            </div>

            <button
              onClick={triggerDirectDownload}
              className={`w-full text-white py-2.5 sm:py-3 px-4 rounded-lg font-semibold text-sm sm:text-base transition-all shadow-sm flex items-center justify-center gap-2 mt-4 sm:mt-0 ${darkMode ? 'bg-[#DA0037] hover:bg-[#E11D48] active:bg-[#B9002E]' : 'bg-[#059669] hover:bg-[#047857] active:bg-[#064E3B]'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download Selection
            </button>
          </div>
        </div>

        {/* Right: Quality Selector (Sorted) */}
        <div className={`rounded-xl p-0 shadow-sm border overflow-hidden flex flex-col transition-colors duration-500 ${darkMode ? 'bg-[#1F1F1F] border-[#333333]' : 'bg-white border-gray-200'}`}>
          <div className={`px-5 py-4 border-b ${darkMode ? 'border-[#333333] bg-[#282828]/50' : 'border-gray-200 bg-gray-50/50'}`}>
             <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${darkMode ? 'text-[#EDEDED]' : 'text-[#18181B]'}`}>
               Format Options
             </h4>
          </div>

          <div className={`flex-1 overflow-y-auto max-h-[360px] custom-scrollbar ${darkMode ? 'dark-scrollbar' : ''}`}>
            {video.formats.map((f, index) => (
              <div
                key={index}
                onClick={() => setSelectedFormat(f)}
               className={`group flex items-center justify-between px-5 py-3.5 border-b last:border-b-0 cursor-pointer transition-colors ${
                  selectedFormat?.formatId === f.formatId 
                    ? (darkMode ? 'bg-[#FF2E63]/10 border-b-[#333333]' : 'bg-[#059669]/5 border-b-gray-200') 
                    : (darkMode ? 'bg-[#1F1F1F] hover:bg-[#282828] border-b-[#333333]' : 'bg-white hover:bg-gray-50 border-b-gray-100')
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${selectedFormat?.formatId === f.formatId ? (darkMode ? 'border-[#FF2E63]' : 'border-[#059669]') : (darkMode ? 'border-[#444444]' : 'border-gray-300')}`}>
                     {selectedFormat?.formatId === f.formatId && <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-[#FF2E63]' : 'bg-[#059669]'}`}></div>}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className={`font-semibold text-sm ${selectedFormat?.formatId === f.formatId ? (darkMode ? 'text-[#FF2E63]' : 'text-[#059669]') : (darkMode ? 'text-[#EDEDED]' : 'text-[#18181B]')}`}>{f.quality}</p>
                      {f.hasAudio ? (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${darkMode ? 'bg-[#059669]/15 text-[#34D399]' : 'bg-green-100 text-green-700'}`}>HD</span>
                      ) : (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase opacity-80 ${darkMode ? 'bg-[#F43F5E]/15 text-[#FB7185]' : 'bg-red-100 text-red-700'}`}>No Sound</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                       <span className={`text-[10px] font-medium uppercase transition-colors ${darkMode ? 'text-[#71717A]' : 'text-slate-500'}`}>{f.extension}</span>
                       <span className={`w-1 h-1 rounded-full ${darkMode ? 'bg-[#444444]' : 'bg-gray-300'}`}></span>
                       <p className={`text-[10px] font-medium transition-colors ${darkMode ? 'text-[#A1A1AA]' : 'text-slate-500'}`}>{f.fileSize}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewSection;
