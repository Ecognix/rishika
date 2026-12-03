import "./globals.css";
import Header from "../components/Header";
import { Footer } from "../components/Site";

export const metadata = {
  title: "Rishika Interior | Bespoke Interior Design Studio in Guwahati",
  description:
    "Rishika Interior is a luxury residential and commercial interior design studio in Guwahati, Assam crafting warm, bespoke living spaces and modular kitchens.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
