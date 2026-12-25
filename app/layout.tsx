import type { Metadata } from "next";
import "./globals.css";

const title = "Devindi Jayaweera | QA & Test Automation";
const description =
  "Final-year Computer Science and Technology undergraduate at Uva Wellassa University. Manual test design, REST API validation with Postman, and cross-browser UI automation with Playwright.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Devindi Jayaweera",
    "Software Quality Assurance",
    "Test Automation",
    "Manual Testing",
    "Playwright",
    "Postman",
    "Uva Wellassa University",
  ],
  authors: [{ name: "Devindi Jayaweera" }],
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Poppins:wght@300;400;500;600;700&display=swap"
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased bg-ink text-cream">{children}</body>
    </html>
  );
}
