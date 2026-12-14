import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Lora } from "next/font/google";
import { profile } from "@/lib/content";
import "./mastery.css";

// Self-hosted at build time by next/font. The variable names match the ones
// mastery.css was written against (--font-plex, --font-lora, --font-instrument).
const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-plex",
});
const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Software Engineer`,
    template: `%s · ${profile.name}`,
  },
  description: profile.hero.lede,
  metadataBase: new URL(profile.links.portfolio),
  alternates: { canonical: "/" },
  openGraph: {
    title: `${profile.name} — Software Engineer`,
    description: profile.hero.lede,
    url: profile.links.portfolio,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer`,
    description: profile.hero.lede,
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Chinonso Daniels",
    "Software Engineer",
    "Fullstack",
    "React",
    "TypeScript",
    "FastAPI",
    "IoT",
    "SaaS",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  url: profile.links.portfolio,
  sameAs: [profile.links.github, profile.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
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
      data-theme="light"
      className={`${plex.variable} ${lora.variable} ${instrument.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('cd-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full font-sans">
        {children}
      </body>
    </html>
  );
}
