import React from 'react';
import { ChevronDown, Calendar, Car } from 'lucide-react';
import { CarModel, YearConfig } from '../types';

interface SelectionPanelProps {
  models: CarModel[];
  selectedModel: CarModel | null;
  selectedYear: YearConfig | null;
  onSelectModel: (modelId: string) => void;
  onSelectYear: (yearRange: string) => void;
}

export const SelectionPanel: React.FC<SelectionPanelProps> = ({
  models,
  selectedModel,
  selectedYear,
  onSelectModel,
  onSelectYear,
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-5">
      
      {/* Model Selector */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
          Select Vehicle Model
        </label>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
            <Car size={20} />
          </div>
          <select
            className="w-full appearance-none bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-10 py-4 text-slate-700 font-bold text-base focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all cursor-pointer"
            value={selectedModel?.id || ''}
            onChange={(e) => onSelectModel(e.target.value)}
          >
            <option value="" disabled>Select Model</option>
            {models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <ChevronDown size={20} />
          </div>
        </div>
      </div>

      {/* Year Selector */}
      <div className={`space-y-2 transition-opacity duration-300 ${!selectedModel ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
          Model Year
        </label>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
            <Calendar size={20} />
          </div>
          <select
            className="w-full appearance-none bg-slate-50 border-2 border-slate-100 rounded-2xl pl-12 pr-10 py-4 text-slate-700 font-bold text-base focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all cursor-pointer disabled:bg-slate-100"
            value={selectedYear?.yearRange || ''}
            onChange={(e) => onSelectYear(e.target.value)}
            disabled={!selectedModel}
          >
            <option value="" disabled>
              {selectedModel ? 'Select Year' : 'Select Model First'}
            </option>
            {selectedModel?.years.map((year) => (
              <option key={year.yearRange} value={year.yearRange}>
                {year.yearRange}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <Calendar size={18} className="text-slate-400" />
          </div>
        </div>
      </div>

    </div>
  );
};