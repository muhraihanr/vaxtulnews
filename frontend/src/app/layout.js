import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import Navbar from "./navbar/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portal Berita",
  description: "Portal berita dengan tema gelap simpel dan elegan",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {/* <Navbar /> */}
        {children}
      </body>
    </html>
  );
}
