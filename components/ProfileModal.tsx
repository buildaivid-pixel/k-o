import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { LanguageContext } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';
import { voices } from './TextToSpeech';
import { CloseIcon, AvatarIcon1, AvatarIcon2, AvatarIcon3, AvatarIcon4, AvatarIcon5, AvatarIcon6 } from './Icons';
import type { UserProfile } from '../types';

interface ProfileModalProps {
    onClose: () => void;
}

const avatars = [
    { id: 'avatar1', icon: <AvatarIcon1 className="w-12 h-12"/> },
    { id: 'avatar2', icon: <AvatarIcon2 className="w-12 h-12"/> },
    { id: 'avatar3', icon: <AvatarIcon3 className="w-12 h-12"/> },
    { id: 'avatar4', icon: <AvatarIcon4 className="w-12 h-12"/> },
    { id: 'avatar5', icon: <AvatarIcon5 className="w-12 h-12"/> },
    { id: 'avatar6', icon: <AvatarIcon6 className="w-12 h-12"/> },
];

const ProfileModal: React.FC<ProfileModalProps> = ({ onClose }) => {
    const { userProfile, updateUserProfile } = useContext(UserContext);
    const { setLanguage } = useContext(LanguageContext);
    const { t } = useTranslation();

    const [tempProfile, setTempProfile] = useState<UserProfile>(userProfile);

    const handleSave = () => {
        updateUserProfile(tempProfile);
        setLanguage(tempProfile.language);
        onClose();
    };

    const handleAvatarSelect = (avatarId: string) => {
        setTempProfile(prev => ({ ...prev, avatar: avatarId }));
    };

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const lang = e.target.value as 'en' | 'ar';
        setTempProfile(prev => ({ ...prev, language: lang }));
    };
    
    const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTempProfile(prev => ({ ...prev, defaultVoice: e.target.value }));
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fadeIn" onClick={onClose}>
            <div className="bg-ko-purple w-full max-w-md rounded-2xl shadow-2xl border border-ko-light-purple/50 p-6" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-ko-light-blue">{t('profileSettings')}</h2>
                    <button onClick={onClose} className="text-ko-text-dark hover:text-ko-text">
                        <CloseIcon />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Avatar Selection */}
                    <div>
                        <h3 className="text-lg font-semibold mb-3 text-ko-text">{t('avatar')}</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {avatars.map(({id, icon}) => (
                                <button 
                                    key={id}
                                    onClick={() => handleAvatarSelect(id)}
                                    className={`p-2 rounded-full transition-all duration-200 ${tempProfile.avatar === id ? 'bg-ko-violet ring-2 ring-ko-light-blue' : 'bg-ko-dark-purple hover:bg-ko-light-purple'}`}
                                >
                                    {icon}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Language Selection */}
                    <div>
                        <label htmlFor="language-select" className="block text-lg font-semibold mb-2 text-ko-text">{t('language')}</label>
                        <select
                            id="language-select"
                            value={tempProfile.language}
                            onChange={handleLanguageChange}
                            className="w-full p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none"
                        >
                            <option value="en">English</option>
                            <option value="ar">العربية</option>
                        </select>
                    </div>
                    
                    {/* Default Voice Selection */}
                    <div>
                         <label htmlFor="voice-select-modal" className="block text-lg font-semibold mb-2 text-ko-text">{t('defaultVoice')}</label>
                        <select
                            id="voice-select-modal"
                            value={tempProfile.defaultVoice}
                            onChange={handleVoiceChange}
                            className="w-full p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none"
                        >
                            {voices.map(voice => (
                                <option key={voice.id} value={voice.id}>{voice.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-ko-violet text-white font-semibold rounded-lg hover:bg-ko-blue transition-colors"
                    >
                        {t('saveSettings')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;