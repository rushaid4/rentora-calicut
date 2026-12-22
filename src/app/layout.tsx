import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import { site } from "@/config";
const title = "Rentora Calicut | Rental homes in Kozhikode";
const description =
  "Explore sample houses, villas and apartments across Kozhikode with Rentora Calicut.";
export const metadata = {
  title,
  description,
  openGraph: { title, description },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.locale}>
      <body>{children}</body>
    </html>
  );
}
