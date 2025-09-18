import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jamshaid Portfolio",
  description: "Next.js + Tailwind CSS Professional Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-indigo-600">Jamshaid</h1>
            <div className="flex gap-6">
              {["Home", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="relative font-medium text-gray-700 hover:text-indigo-600 transition"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 py-6 text-center text-gray-600 text-sm mt-10">
          © {new Date().getFullYear()} Jamshaid Ameer. Built with Next.js & Tailwind CSS.
        </footer>
      </body>
    </html>
  );
}
