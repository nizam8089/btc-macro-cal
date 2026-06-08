import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'BTC Macro Calendar',
  description: 'Live economic calendar and macro data for Bitcoin traders',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950 text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
