import Navbar from "./components/layout/navbar";
import "./globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>  
        {children}
      </body>
    </html>
  );
}
