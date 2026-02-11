import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "EduTech Studio | Academic & Digital Solutions",
  description: "Academic & digital solutions for website, mobile app, and academic assistance.",
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900">
        <Navbar />
        {children}
        {modal}
        <Footer />
      </body>
    </html>
  );
}
