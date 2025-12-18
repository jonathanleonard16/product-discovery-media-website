import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "./components/nav";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000",
};

export const metadata: Metadata = {
  title: {
    default: "Product Discovery Media",
    template: "%s | Product Discovery",
  },
  description: "Discover the latest tech and trends.",
  metadataBase: new URL("https://my-domain.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 flex flex-col w-full mx-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
