import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'MemoryAI — Your digital memory', description: 'A private, searchable knowledge system.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
