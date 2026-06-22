import type { Metadata } from 'next'
import './globals.css'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Ki8.io | The Machine-Code Trust Layer',
  description: 'Programmable machine-code specialist for secure codes. QR, DataMatrix, and more with cryptographic identity and provenance.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}
