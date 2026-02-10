import React from 'react';
import { Search, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xs">
          SUB
        </div>
        <h1 className="text-lg font-bold text-slate-800 tracking-tight">Wiper Lookup</h1>
      </div>
      <div className="flex gap-4 text-slate-500">
        <button className="p-1 hover:bg-slate-100 rounded-full transition-colors">
          <Search size={22} />
        </button>
        <button className="p-1 hover:bg-slate-100 rounded-full transition-colors">
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
};