import React, { useState, useRef, useContext, useEffect } from 'react';
import { generateSpeech } from '../services/geminiService';
import { decode, decodeAudioData, createWavBlob } from '../utils/audioUtils';
import Spinner from './Spinner';
import { SoundIcon, PlayIcon, DownloadIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';
import { UserContext } from '../context/UserContext';

// A map of available voices for the dropdown
export const voices = [
    { id: 'Kore', name: 'Kore (Female)' },
    { id: 'Puck', name: 'Puck (Male)' },
    { id: 'Charon', name: 'Charon (Male)' },
    { id: 'Fenrir', name: 'Fenrir (Male)' },
    { id: 'Zephyr', name: 'Zephyr (Female)' },
];

const TextToSpeech: React.FC = () => {
    const { t } = useTranslation();
    const { userProfile } = useContext(UserContext);

    const [text, setText] = useState(t('ttsDefaultText'));
    const [selectedVoice, setSelectedVoice] = useState(userProfile.defaultVoice);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
    const [rawAudioData, setRawAudioData] = useState<Uint8Array | null>(null);

    // Update voice if the default changes in profile
    useEffect(() => {
        setSelectedVoice(userProfile.defaultVoice);
    }, [userProfile.defaultVoice]);

    const audioContextRef = useRef<AudioContext | null>(null);

    const getAudioContext = () => {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        return audioContextRef.current;
    }

    const handleGenerateSpeech = async () => {
        if (text.trim() === '' || isLoading) return;
        setIsLoading(true);
        setError(null);
        setAudioBuffer(null);
        setRawAudioData(null);

        try {
            const base64Audio = await generateSpeech(text, selectedVoice);
            const audioData = decode(base64Audio);
            setRawAudioData(audioData);
            const context = getAudioContext();
            const buffer = await decodeAudioData(audioData, context, 24000, 1);
            setAudioBuffer(buffer);
        } catch (err) {
            setError(t('ttsError'));
        } finally {
            setIsLoading(false);
        }
    };

    const playAudio = () => {
        if (!audioBuffer) return;
        const context = getAudioContext();
        if (context.state === 'suspended') {
            context.resume();
        }
        const source = context.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(context.destination);
        source.start(0);
    };

    const handleDownload = () => {
        if (!rawAudioData) return;
        const wavBlob = createWavBlob(rawAudioData, 24000);
        const url = URL.createObjectURL(wavBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'k-o-ai-speech.wav';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="bg-ko-purple p-4 sm:p-6 rounded-xl shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 text-center text-ko-light-blue">{t('textToSpeech')}</h2>
            
            <div className="space-y-4">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={t('ttsPlaceholder')}
                    className="w-full p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none transition-all h-32 resize-none"
                    disabled={isLoading}
                />
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-1 w-full">
                        <label htmlFor="voice-select" className="block text-sm font-medium text-ko-text-dark mb-1">{t('selectVoice')}</label>
                        <select
                            id="voice-select"
                            value={selectedVoice}
                            onChange={(e) => setSelectedVoice(e.target.value)}
                            disabled={isLoading}
                            className="w-full p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none transition-all"
                        >
                            {voices.map(voice => (
                                <option key={voice.id} value={voice.id}>{voice.name}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleGenerateSpeech}
                        disabled={isLoading || text.trim() === ''}
                        className="w-full sm:w-auto self-end px-4 py-2 text-white bg-ko-violet rounded-lg disabled:bg-ko-light-purple disabled:cursor-not-allowed hover:bg-ko-blue transition-colors flex items-center justify-center gap-2"
                    >
                        {isLoading ? <Spinner /> : <SoundIcon className="w-5 h-5"/>}
                        <span>{isLoading ? t('generating') : t('generateSpeech')}</span>
                    </button>
                </div>
            </div>

            {error && <div className="mt-4 p-3 bg-red-900/50 text-red-300 rounded-lg">{error}</div>}

            {audioBuffer && (
                <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4 animate-fadeIn">
                    <button
                        onClick={playAudio}
                        className="w-full sm:w-auto px-6 py-3 text-white bg-ko-blue rounded-lg hover:bg-ko-violet transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
                    >
                        <PlayIcon className="w-6 h-6" /> {t('playAudio')}
                    </button>
                     <button
                        onClick={handleDownload}
                        className="w-full sm:w-auto px-6 py-3 text-ko-text bg-ko-light-purple rounded-lg hover:bg-ko-violet hover:text-white transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
                    >
                        <DownloadIcon className="w-6 h-6" /> {t('downloadAudio')}
                    </button>
                </div>
            )}
        </div>
    );
};

export default TextToSpeech;