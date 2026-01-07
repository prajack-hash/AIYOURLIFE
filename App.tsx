import React, { useState, useRef, useEffect } from 'react';
import { Search, Book, Sparkles, AlertCircle, ChevronRight, Bookmark } from 'lucide-react';
import { generateBookAnalysis } from './services/geminiService';
import { LoadingState } from './components/LoadingState';
import { MarkdownRenderer } from './components/MarkdownRenderer';

const SAMPLE_BOOKS = [
  "Atomic Habits",
  "Thinking, Fast and Slow",
  "Sapiens",
  "Deep Work"
];

function App() {
  const [bookTitle, setBookTitle] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!bookTitle.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setReport(null);

    try {
      const data = await generateBookAnalysis(bookTitle);
      setReport(data);
    } catch (err: any) {
      setError(err.message || "Failed to analyze book. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (report && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [report]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full text-indigo-400 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Powered by Gemini Pro</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            DeepRead <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">AI</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Transform any book into a deep, actionable intelligence report. 
            Deep understanding, knowledge networking, and practical application.
          </p>
        </div>

        {/* Search Section */}
        <div className={`transition-all duration-700 ease-in-out ${report ? 'translate-y-0' : 'translate-y-0'}`}>
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-slate-900 rounded-xl border border-slate-700 shadow-2xl p-2">
                <Book className="w-6 h-6 text-slate-500 ml-3" />
                <input
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="Enter book title (e.g., 'Zero to One')"
                  className="flex-1 bg-transparent border-none outline-none text-white px-4 py-3 placeholder:text-slate-600 text-lg"
                  disabled={isAnalyzing}
                />
                <button
                  type="submit"
                  disabled={!bookTitle.trim() || isAnalyzing}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <Search className="w-6 h-6" />
                  )}
                </button>
              </div>
            </form>

            {/* Suggestions */}
            {!report && !isAnalyzing && (
              <div className="mt-8 text-center">
                <p className="text-slate-500 text-sm mb-4">Try analyzing classic titles</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {SAMPLE_BOOKS.map((book) => (
                    <button
                      key={book}
                      onClick={() => {
                        setBookTitle(book);
                        // Optional: auto-submit
                        // handleSearch(); 
                      }}
                      className="px-4 py-2 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800 rounded-full text-slate-400 hover:text-indigo-300 text-sm transition-all"
                    >
                      {book}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-16">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start space-x-3 max-w-2xl mx-auto">
              <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
              <div>
                <h3 className="text-red-400 font-medium">Analysis Error</h3>
                <p className="text-red-400/80 text-sm mt-1">{error}</p>
              </div>
            </div>
          )}

          {isAnalyzing && <LoadingState />}

          {report && (
            <div ref={resultRef} className="animate-fade-in-up">
              <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {/* Decorative bookmark */}
                <div className="absolute top-0 right-10">
                  <div className="w-12 h-16 bg-indigo-600 shadow-lg flex items-end justify-center pb-2 rounded-b-sm">
                    <Bookmark className="text-white/80 w-6 h-6" />
                  </div>
                </div>

                <div className="mb-8 border-b border-slate-800 pb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">{bookTitle}</h2>
                  <div className="flex items-center space-x-2 text-indigo-400 text-sm uppercase tracking-wider font-semibold">
                    <span>Deep Analysis Report</span>
                    <ChevronRight className="w-4 h-4" />
                    <span>Generated by DeepRead AI</span>
                  </div>
                </div>

                <MarkdownRenderer content={report} />

                <div className="mt-12 pt-8 border-t border-slate-800 flex justify-between items-center text-slate-500 text-sm">
                  <span>© DeepRead AI</span>
                  <button 
                    onClick={() => window.print()}
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Print / Save PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
