import React, { useState, useEffect } from 'react';
import { Search, Sparkles, AlertCircle } from 'lucide-react';
import { DictionaryCard } from './components/DictionaryCard';
import { VocabularyLog } from './components/VocabularyLog';
import { fetchDictionaryEntry } from './services/geminiService';
import { DictionaryEntry } from './types';

export default function App() {
  const [query, setQuery] = useState('');
  const [currentEntry, setCurrentEntry] = useState<DictionaryEntry | null>(null);
  const [history, setHistory] = useState<DictionaryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Focus input on mount
  useEffect(() => {
    const input = document.getElementById('search-input');
    if (input) input.focus();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentEntry(null); // Clear current view while loading

    try {
      const result = await fetchDictionaryEntry(query);
      setCurrentEntry(result);
      setHistory(prev => [...prev, result]);
    } catch (err) {
      setError("Failed to translate. Please check your connection or try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = (entry: DictionaryEntry) => {
    setCurrentEntry(entry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 pb-12">
      {/* Navbar / Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <Sparkles size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">NativeSpeak</span>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Your Authentic Spoken English Coach
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-10">
            <form onSubmit={handleSearch} className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className={`h-5 w-5 ${loading ? 'text-indigo-400 animate-pulse' : 'text-gray-400 group-focus-within:text-indigo-600'}`} />
                </div>
                <input
                    id="search-input"
                    type="text"
                    className="block w-full pl-11 pr-4 py-4 bg-white border border-gray-200 rounded-full leading-5 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm transition-all text-lg"
                    placeholder="Enter a Chinese word, sentence, or concept..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={loading}
                />
                <button 
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="absolute inset-y-2 right-2 px-6 bg-indigo-600 text-white rounded-full font-medium text-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? 'Thinking...' : 'Ask AI'}
                </button>
            </form>
            <p className="mt-3 text-center text-xs text-gray-400">
                Try: "加油", "社死", "break a leg", or "I want to invite you to coffee"
            </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Main Result Area */}
            <div className="lg:col-span-8">
                {error && (
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-start gap-3 text-red-700 max-w-2xl mx-auto">
                        <AlertCircle size={20} className="mt-0.5" />
                        <p>{error}</p>
                    </div>
                )}

                {!currentEntry && !loading && !error && (
                    <div className="text-center py-20 opacity-50">
                        <div className="bg-gray-100 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center">
                            <Sparkles size={40} className="text-gray-400" />
                        </div>
                        <h3 className="text-xl font-medium text-gray-600">Start your session</h3>
                        <p className="text-gray-400 mt-2">Enter a phrase to get the authentic native expression.</p>
                    </div>
                )}

                {(currentEntry || loading) && (
                    <DictionaryCard entry={currentEntry!} loading={loading} />
                )}
            </div>

            {/* Sidebar / Vocabulary Log */}
            <div className="lg:col-span-4 h-full min-h-[500px]">
                <div className="sticky top-24">
                    <VocabularyLog entries={history} onSelect={handleSelectHistory} />
                </div>
            </div>

        </div>
      </main>
    </div>
  );
}