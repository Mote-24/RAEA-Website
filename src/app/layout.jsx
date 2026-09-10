import "@fontsource-variable/archivo";
import "@fontsource-variable/public-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://raea.vercel.app"),
  title: {
    default: "RAEA — Rocketry and Aviation Engineering Association",
    template: "%s — RAEA",
  },
  description:
    "RAEA is a student-led aerospace, aviation, rocketry, and engineering organization. Students design, build, test, present, compete, teach, and lead.",
  openGraph: {
    title: "RAEA — Rocketry and Aviation Engineering Association",
    description:
      "Student-led aerospace and engineering. Build. Design. Fly.",
    type: "website",
  },
};

export const viewport = { themeColor: "#0B1F3A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-paper notation"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
