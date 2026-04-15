'use client';

import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { AuthProvider } from '@/lib/AuthContext';
import '@/globals.css';

// Metadata can't be used in client components, so we'll set it via component instead
// export const metadata: Metadata = { ... }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="scroll-smooth" lang="en">
      <head>
        <title>KROS | Institutional Kenyan Real Estate</title>
        <meta name="description" content="KROS provides secure access to Kenya's most prestigious institutional-grade assets. With verified titles and blockchain-backed transparency, we protect the capital of the global Kenyan diaspora and institutional partners." />
        <meta name="keywords" content="Kenyan real estate, institutional investment, diaspora investment, property verification, Kenya properties" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface text-on-surface font-body selection:bg-primary-container">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
