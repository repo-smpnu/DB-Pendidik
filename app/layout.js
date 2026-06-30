import './globals.css';

export const metadata = {
  title: 'Sistem Database Guru & Staf Sekolah',
  description: 'Aplikasi manajemen database guru dan staf administrasi sekolah terintegrasi dengan Supabase.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        {/* Tailwind CSS CDN fallback just in case or standard font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
