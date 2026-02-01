import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { AntdRegistry } from '@ant-design/nextjs-registry';

const poppins = Poppins({
  variable: "--font-Poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"]
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        <section
          className="bg-neutral-50 min-h-screen"
        >
          <Navbar/>
          <Sidebar/>
          <div className="pt-8 lg:pl-75 lg:pr-8 px-8 pb-6">
            <div className="bg-white border border-neutral-200 rounded-2xl p-4">
              <AntdRegistry>{children}</AntdRegistry>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
