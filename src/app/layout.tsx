import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

// Load Urbanist font with weights suitable for clean titles and form fields
const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  title: "Doctor Appointment Booking System",
  description: "Book sequential tokens with SMS notifications",
  icons: {
    icon: "/favicon.svg", // Points to public/favicon.svg
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${urbanist.className} antialiased bg-slate-50 text-slate-800`}
      >
        {children}
      </body>
    </html>
  );
}
