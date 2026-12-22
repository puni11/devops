import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/component/NavBar";
import Footer from "@/component/Footer";
import EnquiryModal from "@/component/EnquiryModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DevOps Training in Jaipur | Online & Classroom Course – Grras",

  description:
    "Learn DevOps with Grras Solutions. Get practical training in Linux, AWS, Docker, Kubernetes, CI/CD and Automation. Online and classroom training available.",

  keywords: [
    "DevOps Training",
    "DevOps Training in Jaipur",
    "DevOps Course in Jaipur",
    "Online DevOps Training",
    "DevOps Classes",
    "AWS DevOps Training",
    "Docker and Kubernetes Training",
    "CI/CD Training",
    "DevOps Institute",
  ],

  alternates: {
    canonical: "https://devops.grras.com",
  },

  openGraph: {
    title: "DevOps Training in Jaipur | Grras Solutions",
    description:
      "Build practical DevOps skills with hands-on training in Linux, AWS, Docker, Kubernetes, CI/CD and Automation. Join online or classroom sessions with Grras Solutions.",
    url: "https://devops.grras.com",
    siteName: "Grras Solutions",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://devops.grras.com/ima.jpg",
        width: 1200,
        height: 630,
        alt: "DevOps training at Grras Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "DevOps Training in Jaipur | Grras Solutions",
    description:
      "Learn Linux, AWS, Docker, Kubernetes, CI/CD and Automation with practical DevOps training at Grras Solutions.",
    images: ["https://devops.grras.com/ima.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavBar />
        {children}
        <Footer />
        <EnquiryModal />
        </body>
    </html>
  );
}
