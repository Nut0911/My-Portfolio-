"use client" ;

import type { Metadata } from "next" ;
import Link from "next/link" ;
import {usePathname} from "next/navigation" ;
import "./globals.css" ;

export default function Rootlayout ({
  children,
}: {
  children: React.ReactNode ;
}) {
  const pathname = usePathname() ;

  const getNavLinkClass = (path: string) => {
    const baseclass = "text-sm font-medium transition duration-200 relative py-1";

    if (pathname === path) {
      return `${baseclass} text-indigo-600 font-seibolde`;
    }
    return `${baseclass} text-slate-600 hover:text-indigo-600`;
  };

  return (
    <html lang="th" style={{ colorScheme: 'light'}}>
      <body className="bg-slate-50 text-slate-800 font-sans min-h-screen flex flex-col justify-between antialiased">

        {/* Navbar */}
        <nav className="sticky top-0 bg-white border-b border-slate-200 z-50 shadow-sm">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-indigo-600 hover:opacity-80 transition">
              My Portfolio
            </Link>

            <div className="flex space-x-6">
              <Link href="/" className={getNavLinkClass("/")}>
                Home
                {pathname === "/" && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"/>
                  )}
              </Link>

              <Link href="/projectt" className={getNavLinkClass("/projectt")}>
                Projects
                {pathname === "/projectt" && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"/>
                  )}
              </Link>

              <Link href="/contact" className={getNavLinkClass("/contact")}>
                Contact
                {pathname === "/contact" && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"/>
                  )}
              </Link>

            </div>
          </div>
        </nav>
        
        {/* Main Content */}
        <main className="flex-grow bg-slate-50">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center py-6 text-xs bg-slate-900 border-slate-800 text-slate-400">
          &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
        </footer>
      </body>
      </html>
  );
}