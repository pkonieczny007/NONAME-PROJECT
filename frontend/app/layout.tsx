import './globals.css'

export const metadata = {
  title: 'Burn & Claim System',
  description: 'Burn XEN on Optimism, claim on X1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
