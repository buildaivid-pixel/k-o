import React, { useState } from 'react';
import { generateGroundedAnswer } from '../services/geminiService';
import type { GroundingMetadata } from '../types';
import Spinner from './Spinner';
import { ExternalLinkIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

const GroundedSearch: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<{ text: string; groundingMetadata: GroundingMetadata | null } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleSearch = async () => {
    if (prompt.trim() === '' || isLoading) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await generateGroundedAnswer(prompt);
      setResult(response);
    } catch (err) {
      setError(t('searchError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-ko-purple p-4 sm:p-6 rounded-xl shadow-2xl">
      <h2 className="text-xl font-semibold mb-4 text-center text-ko-light-blue">{t('groundedSearch')}</h2>
      <div className="flex flex-col sm:flex-row items-center gap-2 mb-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder={t('searchPlaceholder')}
          className="w-full sm:flex-1 p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none transition-all"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || prompt.trim() === ''}
          className="w-full sm:w-auto px-4 py-2 text-white bg-ko-violet rounded-lg disabled:bg-ko-light-purple disabled:cursor-not-allowed hover:bg-ko-blue transition-colors"
        >
          {isLoading ? t('searching') : t('search')}
        </button>
      </div>

      {isLoading && <Spinner />}
      {error && <div className="mt-4 p-3 bg-red-900/50 text-red-300 rounded-lg">{error}</div>}
      
      {result && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="p-4 bg-ko-dark-purple/70 rounded-lg border border-ko-light-purple/50">
            <h3 className="font-semibold text-lg mb-2 text-ko-light-blue">{t('answer')}</h3>
            <p className="text-ko-text whitespace-pre-wrap">{result.text}</p>
          </div>
          
          {result.groundingMetadata?.groundingChunks && result.groundingMetadata.groundingChunks.length > 0 && (
            <div className="p-4 bg-ko-dark-purple/70 rounded-lg border border-ko-light-purple/50">
              <h4 className="font-semibold text-md mb-2 text-ko-light-blue">{t('sources')}</h4>
              <ul className="list-disc list-inside space-y-1">
                {result.groundingMetadata.groundingChunks.map((chunk, index) => (
                  chunk.web && (
                    <li key={index}>
                      <a 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-ko-blue hover:underline inline-flex items-center gap-1"
                      >
                        {chunk.web.title || chunk.web.uri}
                        <ExternalLinkIcon className="h-4 w-4" />
                      </a>
                    </li>
                  )
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GroundedSearch;