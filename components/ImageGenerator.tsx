import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import Spinner from './Spinner';
import { ImageIcon, DownloadIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

const ImageGenerator: React.FC = () => {
    const { t } = useTranslation();
    const [prompt, setPrompt] = useState(t('imageDefaultPrompt'));
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateImage = async () => {
        if (prompt.trim() === '' || isLoading) return;
        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        try {
            const base64Image = await generateImage(prompt);
            const url = `data:image/png;base64,${base64Image}`;
            setImageUrl(url);
        } catch (err) {
            setError(err instanceof Error ? err.message : t('imageError'));
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = () => {
        if (!imageUrl) return;
        const link = document.createElement('a');
        link.href = imageUrl;
        const filename = prompt
            .substring(0, 30)
            .replace(/[^a-z0-9]/gi, '_')
            .toLowerCase();
        link.download = `k-o-ai_${filename || 'generated'}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-ko-purple p-4 sm:p-6 rounded-xl shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 text-center text-ko-light-blue">{t('imageGeneration')}</h2>
            
            <div className="space-y-4">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('imagePlaceholder')}
                    className="w-full p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none transition-all h-24 resize-none"
                    disabled={isLoading}
                />
                
                <div className="flex justify-center">
                    <button
                        onClick={handleGenerateImage}
                        disabled={isLoading || prompt.trim() === ''}
                        className="px-6 py-3 text-white bg-ko-violet rounded-lg disabled:bg-ko-light-purple disabled:cursor-not-allowed hover:bg-ko-blue transition-colors flex items-center justify-center gap-2 text-lg"
                    >
                        {isLoading ? <Spinner /> : <ImageIcon className="w-6 h-6" />}
                        <span>{isLoading ? t('generating') : t('generateImage')}</span>
                    </button>
                </div>
            </div>

            {error && <div className="mt-4 p-3 bg-red-900/50 text-red-300 rounded-lg">{error}</div>}

            <div className="mt-6 flex justify-center">
                {isLoading && (
                     <div className="w-full max-w-md aspect-square bg-ko-dark-purple/70 rounded-lg flex items-center justify-center border border-ko-light-purple/50">
                        <Spinner />
                     </div>
                )}
                {imageUrl && !isLoading && (
                    <div className="animate-fadeIn w-full max-w-md">
                        <img src={imageUrl} alt={t('generatedImageAlt')} className="rounded-lg shadow-lg w-full h-auto" />
                        <div className="mt-4 flex justify-center">
                            <button
                                onClick={handleDownload}
                                className="px-6 py-3 text-white bg-ko-blue rounded-lg hover:bg-ko-violet transition-colors flex items-center gap-2 text-lg font-semibold"
                            >
                                <DownloadIcon className="w-6 h-6" />
                                <span>{t('downloadImage')}</span>
                            </button>
                        </div>
                    </div>
                )}
                 {!imageUrl && !isLoading && (
                    <div className="w-full max-w-md aspect-square bg-ko-dark-purple/70 rounded-lg flex items-center justify-center border border-ko-light-purple/50 text-ko-text-dark">
                        {t('imagePlaceholderText')}
                    </div>
                 )}
            </div>
        </div>
    );
};

export default ImageGenerator;