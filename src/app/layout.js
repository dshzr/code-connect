import "./globals.css";
import { Inter } from "next/font/google";
import { Aside } from "../components/Aside";

export const metadata = {
  title: "Code Connect",
  description: "Uma rede social para devs!",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="app-container">
          <Aside />
           {children}
          </div>
        
      </body>
    </html>
  );
}
