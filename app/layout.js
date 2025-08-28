import { LanguageProvider } from "../contexts/LanguageContext"
import "./globals.css"

export const metadata = {
  title: "The Slogan Hub - Digital Agency",
  description: "Transform your ideas into digital success",
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
