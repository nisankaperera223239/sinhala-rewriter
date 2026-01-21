import React, { useState, useCallback } from 'react';
import { rewriteToEnglish } from './services/geminiService';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [sinhalaText, setSinhalaText] = useState<string>('');
  const [englishText, setEnglishText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleRewrite = useCallback(async () => {
    if (!sinhalaText.trim()) return;

    setIsLoading(true);
    setError(null);
    setEnglishText('');

    try {
      const result = await rewriteToEnglish(sinhalaText);
      setEnglishText(result);
    } catch (err) {
      setError('Failed to rewrite. Please check your connection.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [sinhalaText]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4 font-sans flex flex-col items-center">
      <div className="w-full max-w-md mt-8">
        <h1 className="text-2xl font-bold mb-2 text-center text-blue-800">Sinhala to English</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Natural, fluent rewriter</p>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <textarea
            value={sinhalaText}
            onChange={(e) => setSinhalaText(e.target.value)}
            placeholder="පටන් ගන්න... (Type Sinhala here)"
            className="w-full h-40 p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none mb-4 text-lg"
            disabled={isLoading}
          />

          <button
            onClick={handleRewrite}
            disabled={isLoading || !sinhalaText.trim()}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors flex justify-center items-center shadow-md active:scale-[0.98] transform"
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                <span>Rewriting...</span>
              </>
            ) : 'Rewrite to English'}
          </button>

          {error && (
            <p className="mt-4 text-red-500 text-xs text-center">{error}</p>
          )}

          {englishText && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h2 className="text-xs font-bold text-gray-400 uppercase mb-3">English Result:</h2>
              <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                <p className="text-lg text-gray-800 leading-snug">{englishText}</p>
              </div>
            </div>
          )}
        </div>

        <p className="text-center mt-8 text-gray-400 text-[10px] uppercase tracking-widest">
          Powered by Gemini AI
        </p>
      </div>
    </div>
  );
};

export default App;
