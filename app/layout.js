export const metadata = {
  title: 'LyftrAi Logo',
  description: 'Minimal logo design for LyftrAi',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
