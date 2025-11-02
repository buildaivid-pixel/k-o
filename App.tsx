import React, { useState, useContext } from 'react';
import ChatBot from './components/ChatBot';
import GroundedSearch from './components/GroundedSearch';
import ImageGenerator from './components/ImageGenerator';
import TextToSpeech from './components/TextToSpeech';
import { ChatIcon, SearchIcon, ImageIcon, SoundIcon, AvatarIcon1, AvatarIcon2, AvatarIcon3, AvatarIcon4, AvatarIcon5, AvatarIcon6, UserIcon } from './components/Icons';
import ProfileModal from './components/ProfileModal';
import { UserContext } from './context/UserContext';
import { useTranslation } from './hooks/useTranslation';


type Feature = 'chat' | 'search' | 'image' | 'tts';

const avatarMap: { [key: string]: React.ReactElement } = {
  'avatar1': <AvatarIcon1 className="w-8 h-8 text-ko-light-blue" />,
  'avatar2': <AvatarIcon2 className="w-8 h-8 text-ko-light-blue" />,
  'avatar3': <AvatarIcon3 className="w-8 h-8 text-ko-light-blue" />,
  'avatar4': <AvatarIcon4 className="w-8 h-8 text-ko-light-blue" />,
  'avatar5': <AvatarIcon5 className="w-8 h-8 text-ko-light-blue" />,
  'avatar6': <AvatarIcon6 className="w-8 h-8 text-ko-light-blue" />,
  'default': <UserIcon className="w-8 h-8 text-ko-light-blue" />,
};


const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<Feature>('chat');
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);
  const { userProfile } = useContext(UserContext);
  const { t } = useTranslation();

  const renderFeature = () => {
    switch (activeFeature) {
      case 'chat':
        return <ChatBot />;
      case 'search':
        return <GroundedSearch />;
      case 'image':
        return <ImageGenerator />;
      case 'tts':
        return <TextToSpeech />;
      default:
        return <ChatBot />;
    }
  };

  const featureButtons: { feature: Feature; labelKey: string; icon: React.ReactElement }[] = [
    { feature: 'chat', labelKey: 'chat', icon: <ChatIcon /> },
    { feature: 'search', labelKey: 'groundedSearch', icon: <SearchIcon /> },
    { feature: 'image', labelKey: 'imageGeneration', icon: <ImageIcon /> },
    { feature: 'tts', labelKey: 'textToSpeech', icon: <SoundIcon /> },
  ];
  
  const selectedAvatar = avatarMap[userProfile.avatar] || avatarMap['default'];

  return (
    <div className="flex flex-col h-screen bg-ko-dark-purple text-ko-text font-sans antialiased">
      <header className="relative flex flex-col items-center justify-center p-4 sm:p-6 bg-ko-purple/30 shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-ko-light-blue to-ko-violet text-transparent bg-clip-text mb-4">
          {t('appTitle')}
        </h1>
        <nav className="flex flex-wrap justify-center gap-2 bg-ko-purple p-2 rounded-full">
          {featureButtons.map(({ feature, labelKey, icon }) => (
            <button
              key={feature}
              onClick={() => setActiveFeature(feature)}
              className={`flex items-center justify-center px-3 py-2 sm:px-4 rounded-full transition-all duration-300 text-sm font-medium ${
                activeFeature === feature
                  ? 'bg-ko-violet text-white shadow-md'
                  : 'text-ko-text-dark hover:bg-ko-light-purple/50'
              }`}
              title={t(labelKey)}
            >
              <span className="sm:mr-2">{icon}</span>
              <span className="hidden sm:inline">{t(labelKey)}</span>
            </button>
          ))}
        </nav>
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
            <button 
              onClick={() => setProfileModalOpen(true)}
              className="p-2 bg-ko-purple rounded-full hover:bg-ko-light-purple transition-colors"
              aria-label={t('profileSettings')}
            >
              {selectedAvatar}
            </button>
        </div>
      </header>
      <main className="flex-1 p-2 sm:p-4 md:p-6 overflow-auto">
        <div className="max-w-4xl mx-auto h-full animate-fadeIn">
          {renderFeature()}
        </div>
      </main>
      {isProfileModalOpen && <ProfileModal onClose={() => setProfileModalOpen(false)} />}
    </div>
  );
};

export default App;