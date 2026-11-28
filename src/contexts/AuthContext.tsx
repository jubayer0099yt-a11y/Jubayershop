import React, { createContext, useContext, useEffect, useState } from 'react';
import { Address, UserProfile } from '../types';

interface AuthContextValue {
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  signIn: (name: string, email: string, phone: string) => void;
  signOut: () => void;
}

const STORAGE_KEY = 'kb_user_profile';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Tariqul Islam',
  email: 'tariqul@kineticbazaar.bd',
  phone: '01711-000000',
  isSignedIn: true,
  addresses: [
    {
      id: 'addr-dhaka-1',
      label: 'Home',
      name: 'Tariqul Islam',
      phone: '01711-000000',
      address: 'House 24, Road 11, Banani',
      district: 'Dhaka',
      upazila: 'Banani',
      area: 'Block E',
      postal_code: '1213',
      is_default: true,
    },
  ],
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddr: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    };
    setProfile((prev) => ({
      ...prev,
      addresses: newAddr.is_default
        ? [newAddr, ...prev.addresses.map((a) => ({ ...a, is_default: false }))]
        : [...prev.addresses, newAddr],
    }));
  };

  const removeAddress = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id),
    }));
  };

  const setDefaultAddress = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({ ...a, is_default: a.id === id })),
    }));
  };

  const signIn = (name: string, email: string, phone: string) => {
    setProfile((prev) => ({
      ...prev,
      name: name || prev.name,
      email: email || prev.email,
      phone: phone || prev.phone,
      isSignedIn: true,
    }));
  };

  const signOut = () => {
    setProfile((prev) => ({ ...prev, isSignedIn: false }));
  };

  return (
    <AuthContext.Provider
      value={{
        profile,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
