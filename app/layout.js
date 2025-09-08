import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Johan Lund · Portfölj",
  description: "Ren och enkel portfölj med projekt och information om mig.",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="container grow py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
