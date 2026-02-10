import React from 'react';
import { Droplets, CheckCircle2 } from 'lucide-react';
import { WiperPart } from '../types';

interface ResultListProps {
  parts: WiperPart[];
}

export const ResultList: React.FC<ResultListProps> = ({ parts }) => {
  if (parts.length === 0) return null;

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex items-center justify-between px-2">
        <h2 className="font-bold text-lg text-slate-800">Matching Results</h2>
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1">
          <CheckCircle2 size={12} />
          Found {parts.length} parts
        </span>
      </div>

      <div className="space-y-3">
        {parts.map((part) => (
          <div 
            key={part.id} 
            className="bg-white p-4 rounded-[20px] shadow-sm border border-slate-100 flex items-start gap-4 transition-transform duration-200"
          >
            {/* Icon Box */}
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100 mt-1">
               <Droplets className="text-slate-400" size={24} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 text-base truncate pr-2">
                  {part.position}
                </h3>
                <span className="font-bold text-blue-600 text-lg">
                  ${part.price.toFixed(2)}
                </span>
              </div>
              
              <p className="text-sm text-slate-500 font-medium mt-1">
                {part.type} <span className="text-slate-300 mx-1">|</span> {part.size}
              </p>
              
              {/* Part Number - Prominent Design */}
              <div className="mt-4">
                <div className="inline-flex flex-col bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 w-full">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-0.5">Part Number</span>
                  <span className="text-lg font-mono font-black text-slate-900 tracking-tight">{part.partNumber}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};