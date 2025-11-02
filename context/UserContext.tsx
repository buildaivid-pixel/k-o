import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { UserProfile } from '../types';

interface UserContextType {
    userProfile: UserProfile;
    updateUserProfile: (newProfile: Partial<UserProfile>) => void;
}

const defaultProfile: UserProfile = {
    avatar: 'avatar1',
    language: 'en',
    defaultVoice: 'Kore',
};

export const UserContext = createContext<UserContextType>({
    userProfile: defaultProfile,
    updateUserProfile: () => {},
});

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [userProfile, setUserProfile] = useState<UserProfile>(() => {
        try {
            const savedProfile = localStorage.getItem('userProfile');
            return savedProfile ? JSON.parse(savedProfile) : defaultProfile;
        } catch (error) {
            console.error("Failed to parse user profile from localStorage", error);
            return defaultProfile;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('userProfile', JSON.stringify(userProfile));
        } catch (error) {
            console.error("Failed to save user profile to localStorage", error);
        }
    }, [userProfile]);

    const updateUserProfile = (newProfile: Partial<UserProfile>) => {
        setUserProfile(prev => ({ ...prev, ...newProfile }));
    };

    return (
        <UserContext.Provider value={{ userProfile, updateUserProfile }}>
            {children}
        </UserContext.Provider>
    );
};