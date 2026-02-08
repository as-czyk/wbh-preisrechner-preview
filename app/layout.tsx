import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WBH Preisrechner",
  description: "",
  icons: {
    icon: "/muehlheim-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
