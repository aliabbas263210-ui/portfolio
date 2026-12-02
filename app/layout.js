import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  title: {
    default: "Ali Abbas | Mechanical Engineer",
    template: "%s | Ali Abbas",
  },
  description: "Portfolio of Ali Abbas, Mechanical Engineering Graduate from Aligarh Muslim University.",
  authors: [{ name: "Ali Abbas" }],
  keywords: [
    "Ali Abbas",
    "Mechanical Engineer",
    "Mechanical Engineering",
    "Aligarh Muslim University",
    "Engineering Portfolio",
  ],
  openGraph: {
    title: "Ali Abbas | Mechanical Engineer",
    description: "Portfolio of Ali Abbas, Mechanical Engineering Graduate from Aligarh Muslim University.",
    siteName: "Ali Abbas Portfolio",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${jakarta.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}