import { Raleway, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import JsonLd from "../components/JsonLd";
import { siteGraph } from "../lib/schema";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "../lib/site";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const defaultDescription =
  "Bachir Oueida is a Douglas Elliman luxury real estate agent in Beverly Hills with 30+ years of experience representing buyers, sellers and investors in Beverly Hills, Bel Air, Century City, Malibu and across Los Angeles. Call 310.722.7727.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bachir Oueida | Beverly Hills Luxury Real Estate Agent",
    template: `%s | ${SITE_NAME}`,
  },
  description: defaultDescription,
  applicationName: SITE_NAME,
  openGraph: {
    title: "Bachir Oueida | Beverly Hills Luxury Real Estate Agent",
    description: defaultDescription,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Bachir Oueida, Beverly Hills luxury real estate agent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bachir Oueida | Beverly Hills Luxury Real Estate Agent",
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${playfairDisplay.variable} antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={siteGraph()} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
