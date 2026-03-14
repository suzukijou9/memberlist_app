import type { Metadata, Viewport } from 'next';
import './globals.css';
import { MembersProvider } from '@/context/MembersContext';

export const metadata: Metadata = {
  title: 'メンバーリスト',
  description: '新卒入社する会社のメンバーを覚えるための人脈管理アプリ',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'メンバーリスト',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="bg-white antialiased">
        <MembersProvider>{children}</MembersProvider>
      </body>
    </html>
  );
}
