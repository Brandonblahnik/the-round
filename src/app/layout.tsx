import type { Metadata } from "next";
import { Libre_Caslon_Text, Inter } from "next/font/google";
import "./globals.css";
import { InvitationModalProvider } from "@/context/InvitationModalContext";
import InvitationModal from "@/components/InvitationModal";

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = "https://www.theroundgolf.com";
const SITE_DESCRIPTION =
  "The Round is a private membership community for accomplished men who use golf as the vehicle for real friendship and connection. Starting in Austin, built to scale nationally.";
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1709525617237-778500c895a8?auto=format&fit=crop&w=2400&q=80";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Round — Private Golf Membership Community",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "The Round",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
    images: [{ url: HERO_IMAGE_URL, alt: "The Round" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Round",
    description: SITE_DESCRIPTION,
    images: [HERO_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreCaslon.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink font-sans">
        <InvitationModalProvider>
          {children}
          <InvitationModal />
        </InvitationModalProvider>
      </body>
    </html>
  );
}
