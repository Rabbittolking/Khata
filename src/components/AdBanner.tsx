import React from 'react';

export const AdBanner = () => {
  return (
    <div 
      className="w-full h-[60px] shrink-0 bg-blue-50 border-t border-blue-100 flex items-center justify-between px-4 cursor-pointer hover:bg-blue-100 transition-colors"
      onClick={() => window.open("https://play.google.com/store/apps/details?id=com.rozkhata.app", "_blank")}
    >
       <div className="flex items-center gap-3">
         <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-200 flex items-center justify-center p-1 font-bold text-blue-600 text-xs text-center leading-tight">
           Roz<br/>Khata
         </div>
         <div>
           <div className="text-sm font-bold text-gray-800">RozKhata Pro</div>
           <div className="text-xs text-green-600 font-medium font-mono border border-green-600 rounded px-1 w-max mt-0.5" style={{ fontSize: '10px' }}>AD</div>
         </div>
       </div>
       <button className="bg-blue-600 text-white text-xs px-4 py-1.5 font-bold rounded-full shadow-sm">
         INSTALL
       </button>
    </div>
  );
}
