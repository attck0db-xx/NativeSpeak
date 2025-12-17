import React from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { DictionaryEntry } from '../types';

interface VocabularyLogProps {
  entries: DictionaryEntry[];
  onSelect: (entry: DictionaryEntry) => void;
}

export const VocabularyLog: React.FC<VocabularyLogProps> = ({ entries, onSelect }) => {
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
      <div className="bg-gray-50 p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-800 font-semibold">
          <Calendar size={18} className="text-indigo-600" />
          <span>Daily Log</span>
        </div>
        <div className="text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
            {dateStr}
        </div>
      </div>
      
      <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between">
         <span className="text-indigo-900 text-sm font-medium">Session Count</span>
         <div className="flex items-center gap-1">
            <span className="text-2xl font-bold text-indigo-600">{entries.length}</span>
            <span className="text-xs text-indigo-400 uppercase tracking-wider">words</span>
         </div>
      </div>

      <div className="overflow-y-auto flex-1 p-2 space-y-2 max-h-[400px] lg:max-h-none">
        {entries.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">
                No words collected yet today.
            </div>
        ) : (
            entries.slice().reverse().map((entry) => (
                <button 
                    key={entry.timestamp}
                    onClick={() => onSelect(entry)}
                    className="w-full text-left bg-white p-3 rounded-lg border border-gray-100 hover:border-indigo-300 hover:shadow-sm transition-all group"
                >
                    <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-gray-800 group-hover:text-indigo-600 truncate">{entry.expression}</span>
                        <Clock size={12} className="text-gray-300 mt-1" />
                    </div>
                    <div className="text-xs text-gray-500 truncate">{entry.meaningChinese}</div>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-green-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                         <CheckCircle2 size={10} />
                         <span>Reviewed</span>
                    </div>
                </button>
            ))
        )}
      </div>
    </div>
  );
};