'use client';

import { SessionProvider } from 'next-auth/react';
import { EmployeeAuthProvider } from '@/context/EmployeeAuthContext';
import { LanguageProvider } from '@/context/LanguageContext';

export default function AuthProvider({ children }) {
  return (
    <SessionProvider>
      <EmployeeAuthProvider>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </EmployeeAuthProvider>
    </SessionProvider>
  );
}
