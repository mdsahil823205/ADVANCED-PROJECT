import React from 'react';
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
const HomeNav = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-500 backdrop-blur-xl ${darkMode ? 'bg-[#111111]/70 border-[#333333]' : 'bg-[#F3F4F4]/80 border-gray-200/60'}`}>
      <nav className="flex justify-between items-center px-4 sm:px-8 py-3.5 sm:py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center shadow-sm ${darkMode ? 'bg-[#FF2E63]' : 'bg-[#059669]'}`}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          </div>
          <h1 className={`text-base sm:text-xl font-extrabold tracking-tight transition-colors duration-500 ${darkMode ? 'text-white' : 'text-[#18181B]'}`}>
            Vault<span className={darkMode ? 'text-[#FF2E63]' : 'text-[#059669]'}>Downloader</span>
          </h1>
        </div>
        <div className="flex gap-1.5 sm:gap-3 items-center">
          <button onClick={() => navigate("/login")} className={`text-xs sm:text-sm font-semibold px-3 py-1.5 sm:px-4 sm:py-2 rounded-md transition-colors duration-300 ${darkMode ? 'text-[#A1A1AA] hover:bg-[#1F1F1F] hover:text-[#EDEDED]' : 'text-[#52525B] hover:bg-black/5 hover:text-[#18181B]'}`}>Login</button>
          <button onClick={() => navigate("/register")} className={`transition-colors duration-300 text-white px-3 py-1.5 sm:px-5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold shadow-sm ${darkMode ? 'bg-[#DA0037] hover:bg-[#B9002E]' : 'bg-[#18181B] hover:bg-[#27272A]'}`}>Register</button>
          <div className={`w-px h-4 mx-1 sm:mx-2 hidden sm:block ${darkMode ? 'bg-[#333333]' : 'bg-gray-300'}`}></div>
          <button onClick={() => setDarkMode(prev => !prev)} className={`p-1.5 sm:p-2 rounded-md transition-all flex items-center justify-center ${darkMode ? 'text-yellow-400 hover:bg-[#1F1F1F]' : 'text-[#52525B] hover:bg-black/5'}`}>
            {darkMode ? <MdLightMode className="text-base sm:text-lg" /> : <MdDarkMode className="text-base sm:text-lg" />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default HomeNav;
