import { GoogleGenAI, GenerateContentResponse, Modality, Chat } from "@google/genai";
import type { GroundingMetadata } from '../types';

// FIX: Initialize the GoogleGenAI client. The API key is assumed to be in process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

let chat: Chat | null = null;

// Function to initialize or get the chat instance for conversational context.
const getChat = () => {
    if (!chat) {
        // FIX: Use ai.chats.create to start a new chat session. Using gemini-2.5-flash as per guidelines for basic text tasks.
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
        });
    }
    return chat;
}

/**
 * Sends a message to the chat bot and returns the response.
 * @param message The message from the user.
 * @returns The bot's response text.
 */
export const sendChatMessage = async (message: string): Promise<string> => {
    try {
        const chatInstance = getChat();
        // FIX: Use chat.sendMessage to send a message in the current chat session.
        const response: GenerateContentResponse = await chatInstance.sendMessage({ message });
        // FIX: Use response.text to get the text from the response, as per guidelines.
        return response.text;
    } catch (error) {
        console.error("Error sending chat message:", error);
        throw new Error("Failed to get a response from the AI.");
    }
};

/**
 * Generates a grounded answer using Google Search.
 * @param prompt The user's question.
 * @returns An object containing the answer text and grounding metadata.
 */
export const generateGroundedAnswer = async (prompt: string): Promise<{ text: string; groundingMetadata: GroundingMetadata | null }> => {
    try {
        // FIX: Use ai.models.generateContent for grounded search with the googleSearch tool.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        // FIX: Use response.text to get the text from the response.
        const text = response.text;
        // FIX: Extract grounding metadata correctly from the response candidate.
        const groundingMetadata: GroundingMetadata | null = response.candidates?.[0]?.groundingMetadata ?? null;
        
        return { text, groundingMetadata };
    } catch (error) {
        console.error("Error generating grounded answer:", error);
        throw new Error("Failed to get a grounded answer from the AI.");
    }
};

/**
 * Generates an image based on a prompt.
 * @param prompt The text prompt for image generation.
 * @returns The base64 encoded string of the generated image.
 */
export const generateImage = async (prompt: string): Promise<string> => {
    try {
        // FIX: Use ai.models.generateImages with imagen-4.0-generate-001 for high-quality image generation.
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            // FIX: The base64 string is in response.generatedImages[0].image.imageBytes as per documentation.
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return base64ImageBytes;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate an image.");
    }
};


/**
 * Generates speech from text using a specified voice.
 * @param text The text to convert to speech.
 * @param voiceName The name of the voice to use.
 * @returns The base64 encoded string of the audio data.
 */
export const generateSpeech = async (text: string, voiceName: string): Promise<string> => {
    try {
        // FIX: Use ai.models.generateContent for text-to-speech with the correct model and config.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                // FIX: responseModalities must be an array with a single Modality.AUDIO element.
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: voiceName },
                    },
                },
            },
        });

        // FIX: Extract the base64 audio data from the response.
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
            return base64Audio;
        } else {
            throw new Error("No audio data received.");
        }
    } catch (error) {
        console.error("Error generating speech:", error);
        throw new Error("Failed to generate speech.");
    }
};
