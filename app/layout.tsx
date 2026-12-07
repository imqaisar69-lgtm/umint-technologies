import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Umint Technologies | Engineering What's Next",
  description: "Umint Technologies helps ambitious businesses build intelligent digital products, modern cloud platforms and AI-powered solutions.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}