import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

// By embedding the translations directly, we avoid the JSON import assertion syntax error.
const en = {
  "appTitle": "K-O AI",
  "chat": "Chat",
  "groundedSearch": "Grounded Search",
  "imageGeneration": "Image Generation",
  "textToSpeech": "Text-to-Speech",
  "profileSettings": "Profile Settings",
  "chatPlaceholder": "Type your message...",
  "chatError": "Sorry, I couldn't get a response. Please try again.",
  "searchPlaceholder": "Ask a question...",
  "search": "Search",
  "searching": "Searching...",
  "searchError": "Failed to get an answer. Please try again.",
  "answer": "Answer:",
  "sources": "Sources:",
  "imagePlaceholder": "Enter a prompt for the image...",
  "generateImage": "Generate Image",
  "generating": "Generating...",
  "imageError": "Failed to generate image. Please try again.",
  "imagePlaceholderText": "Your generated image will appear here.",
  "imageDefaultPrompt": "A majestic lion wearing a crown, studio lighting, hyperrealistic.",
  "generatedImageAlt": "Generated image",
  "downloadImage": "Download Image",
  "ttsPlaceholder": "Enter text to convert to speech...",
  "selectVoice": "Select Voice",
  "generateSpeech": "Generate Speech",
  "playAudio": "Play Audio",
  "downloadAudio": "Download Audio (.wav)",
  "ttsError": "Failed to generate speech. Please try again.",
  "ttsDefaultText": "Hello! Welcome to the K-O AI experience. This is a demonstration of text-to-speech capabilities.",
  "avatar": "Avatar",
  "language": "Language",
  "defaultVoice": "Default Voice",
  "saveSettings": "Save Settings"
};

const ar = {
  "appTitle": "K-O AI",
  "chat": "محادثة",
  "groundedSearch": "بحث مدعوم",
  "imageGeneration": "توليد الصور",
  "textToSpeech": "تحويل النص إلى كلام",
  "profileSettings": "إعدادات الملف الشخصي",
  "chatPlaceholder": "اكتب رسالتك...",
  "chatError": "عذراً، لم أتمكن من الحصول على رد. يرجى المحاولة مرة أخرى.",
  "searchPlaceholder": "اطرح سؤالاً...",
  "search": "بحث",
  "searching": "جاري البحث...",
  "searchError": "فشل في الحصول على إجابة. يرجى المحاولة مرة أخرى.",
  "answer": "الإجابة:",
  "sources": "المصادر:",
  "imagePlaceholder": "أدخل وصفًا للصورة...",
  "generateImage": "توليد الصورة",
  "generating": "جاري التوليد...",
  "imageError": "فشل في توليد الصورة. يرجى المحاولة مرة أخرى.",
  "imagePlaceholderText": "ستظهر صورتك التي تم إنشاؤها هنا.",
  "imageDefaultPrompt": "أسد مهيب يرتدي تاجًا، إضاءة استوديو، واقعية فائقة.",
  "generatedImageAlt": "صورة تم إنشاؤها",
  "downloadImage": "تحميل الصورة",
  "ttsPlaceholder": "أدخل نصًا لتحويله إلى كلام...",
  "selectVoice": "اختر الصوت",
  "generateSpeech": "توليد الكلام",
  "playAudio": "تشغيل الصوت",
  "downloadAudio": "تنزيل الصوت (.wav)",
  "ttsError": "فشل في توليد الكلام. يرجى المحاولة مرة أخرى.",
  "ttsDefaultText": "مرحباً! أهلاً بك في تجربة K-O AI. هذا عرض توضيحي لإمكانيات تحويل النص إلى كلام.",
  "avatar": "الصورة الرمزية",
  "language": "اللغة",
  "defaultVoice": "الصوت الافتراضي",
  "saveSettings": "حفظ الإعدادات"
};

const translations: Record<'en' | 'ar', Record<string, string>> = { en, ar };


export const useTranslation = () => {
    const { language } = useContext(LanguageContext);

    const t = (key: string): string => {
        // Return the translation for the current language, or fallback to English, or finally fallback to the key itself.
        return translations[language]?.[key] || translations.en[key] || key;
    };

    return { t, language };
};