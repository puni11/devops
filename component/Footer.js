'use client'
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const links = [
  ["Introduction", "#introduction"],
  ["Technologies", "#technologies"],
  ["Why Grras", "#why-grras"],
  ["Training modes", "#training-modes"],
  ["FAQs", "#faqs"],
];

export default function Footer() {
  return (
    <footer className={`${inter.className} bg-black px-6 pb-28 pt-8 text-sm text-white/70 md:pb-6`}>
      <div className="mx-auto max-w-7xl text-center md:text-left">
        {/* Row 1: brand and contact */}
        <div className="flex flex-col items-center gap-3 pb-5 md:flex-row md:justify-between">
          <p className="text-xl font-semibold text-white">Grras Solutions</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="tel:+918290008535" className="hover:text-white">+91 82900 08535</a>
            <a href="https://wa.me/918290008535" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          </div>
        </div>

        {/* Row 2: section links */}
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/15 py-5">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-white">{label}</a>
          ))}
        </nav>

        {/* Row 3: copyright */}
        <div className="flex flex-col items-center gap-2 border-t border-white/15 pt-5 text-xs md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Grras Solutions. All rights reserved.</p>
          <Link href="https://grras.com/privacy-policy/" target="_blank" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}