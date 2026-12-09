import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'

const heading = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-heading', weight: ['400', '500', '600', '700'] })
const body = Montserrat({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500', '600', '700'] })
export const metadata: Metadata = { title: 'Hotel Rajhans | Homestay & Restaurant in Puri', description: 'Discover a comfortable stay at Hotel Rajhans on Puri–Konark Marine Drive. Explore rooms and enquire directly with our manager.' }
export const viewport: Viewport = { themeColor: '#173a30' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`bg-background ${heading.variable} ${body.variable}`}><body className="font-sans antialiased">{children}</body></html> }
