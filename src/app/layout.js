import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Finance Pro",
  description: "Personal Tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#030712] text-white antialiased">
        <div className="flex min-h-screen">
          {/* Sticky Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="flex-1 p-6 md:p-8 lg:p-10">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
