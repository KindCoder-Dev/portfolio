import type { Metadata } from "next";
import { Cousine } from "next/font/google";
import "./globals.css";

const cousine = Cousine({
  weight: ["400", "700"],
  variable: "--font-cousine",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "KindCoder - портфолио веб-разработчика",
  description:
    "Портфолио веб-разработчика KindCoder: проекты на Next.js и TypeScript, отзывы и форма заявки.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${cousine.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
