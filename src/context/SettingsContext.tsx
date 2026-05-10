import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';

interface SiteSettings {
  prices: {
    basic: string;
    pro: string;
    elite: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    twitter: string;
    youtube: string;
    whatsapp: string;
  };
  branding: {
    logoText: string;
    accentColor: string;
    dpUrl: string;
  };
  appearance: {
    imageFilter: 'none' | 'grayscale';
  };
  services: string[];
  gallery: string[];
}

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => Promise<void>;
  isAdmin: boolean;
  user: User | null;
  login: (password: string) => boolean;
  logout: () => void;
  loading: boolean;
}

const defaultSettings: SiteSettings = {
  prices: {
    basic: '₹2,499',
    pro: '₹4,999',
    elite: '₹7,999',
  },
  socialLinks: {
    instagram: '#',
    facebook: '#',
    twitter: '#',
    youtube: '#',
    whatsapp: '919999999999',
  },
  branding: {
    logoText: 'FITTVERSE',
    accentColor: '#a855f7',
    dpUrl: '',
  },
  appearance: {
    imageFilter: 'none',
  },
  services: ['Metabolic HIIT', 'Tactical CrossFit', 'Elite Strength', 'Cyber Yoga', 'Zumba', 'Kickboxing'],
  gallery: [
    'https://lh3.googleusercontent.com/p/AF1QipNUJHQEg4Np1vMDsy7hsGEnCV_UsYlbYM9rOyST=w1000',
    'https://lh3.googleusercontent.com/p/AF1QipNYJ3Q5wZF156_z8i4DRywSqyT7PoLDM6i3ZYP=w1000',
    'https://lh3.googleusercontent.com/p/AF1QipNYtsOT8NJ8nPDCcOyDK5vp-EainuA5BIDnRiD=w1000',
    'https://lh3.googleusercontent.com/gpms-cs-s/ABJJf51XbI2_WLEAVWzyvBKnv574VcEKqMA5V0mJvwybCgxm8wo98PI0IiB6xGOt0f4OEUkLcCVtl1-r7Zha3-cABU0-PX5C0M6YZ_oqB3uQa0RBfK6-jAv9CZPw-tnW8v9jhfROko2V-w=w1000',
  ],
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('fittverse_admin') === 'true');

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    const settingsDoc = doc(db, 'settings', 'global');
    
    const unsubscribeSettings = onSnapshot(settingsDoc, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as SiteSettings;
        setSettings(data);
        document.documentElement.style.setProperty('--color-brand', data.branding.accentColor);
      } else {
        console.warn('No remote settings found, using defaults.');
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/global');
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeSettings();
    };
  }, []);

  const updateSettings = async (newSettings: Partial<SiteSettings>) => {
    const updated = { ...settings, ...newSettings };
    try {
      await setDoc(doc(db, 'settings', 'global'), updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'settings/global');
    }
  };

  const login = (password: string) => {
    if (password === '000664411') {
      setIsAdmin(true);
      sessionStorage.setItem('fittverse_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('fittverse_admin');
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, isAdmin, user, login, logout, loading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
