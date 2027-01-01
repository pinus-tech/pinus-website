import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/ui/Header";
import Footer from "./components/ui/Footer";
// Parked with the account-dependent features; restore when those pages return.
// import { AuthProvider } from "@/lib/contexts/AuthContext";
import { Analytics } from "@vercel/analytics/next";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perhimpunan Indonesia NUS | PINUS",
  description:
    "Perhimpunan Indonesia at NUS (PINUS) is a student organization dedicated to fostering a strong sense of community among Indonesian students at the National University of Singapore (NUS).",
  metadataBase: new URL("https://pinusonline.org/"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.className} antialiased`}>
        {/* <AuthProvider> — intentionally disabled for the public four-page site. */}
        <Header />
        {children}
        <Footer />
        {/* </AuthProvider> */}
        <Analytics />
      </body>
    </html>
  );
}
