import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'सहायक | आपका AI असिस्टेंट',
  description:
    'हिंदी AI असिस्टेंट — चैट करें, रिमाइंडर जोड़ें और सुरक्षित UPI पेमेंट लिंक बनाएँ।',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className="bg-background">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Rajdhani:wght@400;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
