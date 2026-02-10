import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SelectionPanel } from './components/SelectionPanel';
import { ResultList } from './components/ResultList';
import { CAR_DATABASE } from './constants';
import { CarModel, YearConfig } from './types';
import { Layers } from 'lucide-react';

export default function App() {
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [selectedYearRange, setSelectedYearRange] = useState<string>('');

  // Derived state for current model object
  const currentModel: CarModel | null = useMemo(() => {
    return selectedModelId ? CAR_DATABASE[selectedModelId] : null;
  }, [selectedModelId]);

  // Derived state for current year object
  const currentYearConfig: YearConfig | null = useMemo(() => {
    if (!currentModel || !selectedYearRange) return null;
    return currentModel.years.find(y => y.yearRange === selectedYearRange) || null;
  }, [currentModel, selectedYearRange]);

  const handleModelSelect = (modelId: string) => {
    setSelectedModelId(modelId);
    setSelectedYearRange(''); // Reset year when model changes
  };

  const handleYearSelect = (yearRange: string) => {
    setSelectedYearRange(yearRange);
  };

  const allModels = Object.values(CAR_DATABASE);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="px-5 py-6 space-y-6 max-w-md mx-auto">
        
        {/* Banner */}
        <div className="bg-gradient-to-br from-blue-700 to-indigo-600 rounded-[28px] p-6 text-white shadow-lg shadow-blue-900/10 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-semibold opacity-80 mb-1 tracking-widest uppercase">Genuine Parts</p>
            <h2 className="text-2xl font-bold mb-2">Find Your Perfect Fit</h2>
            <p className="text-sm opacity-90">Official data. Guaranteed compatibility.</p>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        {/* Selection Area */}
        <SelectionPanel 
          models={allModels}
          selectedModel={currentModel}
          selectedYear={currentYearConfig}
          onSelectModel={handleModelSelect}
          onSelectYear={handleYearSelect}
        />

        {/* Results Area */}
        {currentYearConfig ? (
          <ResultList parts={currentYearConfig.parts} />
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 opacity-50">
             <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-400">
               <Layers size={28} />
             </div>
             <p className="text-sm text-slate-500 font-medium">Please select vehicle details above</p>
          </div>
        )}

      </main>
    </div>
  );
}