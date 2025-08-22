import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopX | Modern E‑Commerce",
  description: "Discover curated products with a delightful shopping experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-screen bg-white text-gray-900 antialiased`}>        
        <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              ShopX
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/cart" className="hover:text-blue-600">Cart</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">
          {/* Providers must be client-side; wrap children */}
          {/* @ts-expect-error Server Component passing children to client provider wrapper */}
          {require("./providers").default({ children })}
        </main>
        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-gray-500">
            © {new Date().getFullYear()} ShopX. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
