import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Saad Mohammed | Frontend Developer (React, Next.js)',
  description: 'Portfolio of Saad Mohammed, a frontend developer building fast, responsive web apps with React and Next.js.',
};

const init = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.remove('dark');var l=localStorage.getItem('lang');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl'}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body suppressHydrationWarning style={{ fontFamily: "Inter, Cairo, system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
