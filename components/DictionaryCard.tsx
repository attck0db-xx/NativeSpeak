import React from 'react';
import { Volume2, BookOpen, Lightbulb, MessageCircle } from 'lucide-react';
import { DictionaryEntry, TTSLocale } from '../types';
import { speakText } from '../services/ttsService';

interface DictionaryCardProps {
  entry: DictionaryEntry;
  loading?: boolean;
}

export const DictionaryCard: React.FC<DictionaryCardProps> = ({ entry, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-2xl mx-auto animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/6 mb-8"></div>
        <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden w-full max-w-2xl mx-auto transition-all duration-300 hover:shadow-xl">
      {/* Header */}
      <div className="p-8 border-b border-gray-50 bg-gradient-to-r from-blue-50/50 to-transparent">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">{entry.expression}</h1>
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium italic">
          {entry.partOfSpeech}
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Pronunciation */}
        <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => speakText(entry.expression, TTSLocale.US)}>
                <span className="text-2xl">🇺🇸</span>
                <span className="font-mono text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">/{entry.ipaUS}/</span>
                <button className="p-2 rounded-full hover:bg-gray-100 text-blue-500 transition-colors" aria-label="Play US Audio">
                    <Volume2 size={20} />
                </button>
            </div>
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => speakText(entry.expression, TTSLocale.UK)}>
                <span className="text-2xl">🇬🇧</span>
                <span className="font-mono text-gray-600 bg-gray-50 px-2 py-1 rounded border border-gray-200">/{entry.ipaUK}/</span>
                <button className="p-2 rounded-full hover:bg-gray-100 text-indigo-500 transition-colors" aria-label="Play UK Audio">
                    <Volume2 size={20} />
                </button>
            </div>
        </div>

        {/* Meaning */}
        <div>
            <div className="flex items-center gap-2 mb-2 text-gray-900 font-semibold">
                <BookOpen size={18} className="text-blue-600" />
                <h2>Meaning</h2>
            </div>
            <p className="text-lg text-gray-800 leading-relaxed mb-1">{entry.meaningEnglish}</p>
            <p className="text-gray-500 italic">({entry.meaningChinese})</p>
        </div>

        {/* Context & Nuance */}
        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
            <div className="flex items-center gap-2 mb-2 text-yellow-900 font-semibold">
                <Lightbulb size={18} className="text-yellow-600" />
                <h2>Context & Nuance</h2>
            </div>
            <p className="text-yellow-900/90 text-sm leading-relaxed mb-1">
                {entry.contextNuance}
            </p>
            <p className="text-yellow-700/70 text-xs italic leading-relaxed">
                {entry.contextNuanceChinese}
            </p>
        </div>

        {/* Examples */}
        <div>
            <div className="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                <MessageCircle size={18} className="text-green-600" />
                <h2>Examples</h2>
            </div>
            <ul className="space-y-3">
                {entry.examples.map((ex, idx) => (
                    <li key={idx} className="flex gap-3 text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors">
                        <span className="text-green-500 font-bold select-none mt-1">•</span>
                        <div className="flex flex-col">
                            <span className="text-gray-900">"{ex.english}"</span>
                            <span className="text-gray-500 text-sm mt-0.5">{ex.chinese}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </div>
  );
};