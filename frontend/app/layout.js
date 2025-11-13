import './globals.css';

export const metadata = {
  title: 'Todo Tracker',
  description: 'Simple Todo Tracker built with Next.js & Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen transition-colors">
        <header className="flex items-center justify-between p-4 border-b border-slate-200 bg-white/70 backdrop-blur sticky top-0">
          <h1 className="text-lg font-semibold">Todo Tracker</h1>
        </header>

        <main className="container mx-auto p-4">
          <div className="mx-auto w-full">{children}</div>
        </main>
      </body>
    </html>
  );
}
