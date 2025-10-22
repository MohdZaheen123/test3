import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

  export const metadata = {
    title: "AmazonPro",
      description: "Optimize your Amazon product listings with AI. Get keyword-rich titles, compelling bullet points, and SEO-optimized descriptions instantly. Increase visibility and boost sales with intelligent listing optimization.",
      keywords: ["Amazon listing optimizer", "product listing optimization", "Amazon SEO", "AI product optimization", "Amazon keywords", "listing enhancement", "Amazon seller tools"],
  };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body >
        <div className='w-full h-full '>
          <div className='max-w-[110rem]  scroll-smooth mx-auto'>
            <Navbar></Navbar>
            <div className='main'>
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}