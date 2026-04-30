import "./globals.css";

import { Gamja_Flower } from "next/font/google";

export const metadata = {
  title: {
    template: "%s | Todo App",
    default: "Todo App",
  },
  description: "Next.js 타임어택",
};

const gamjaFlower = Gamja_Flower({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`min-h-screen ${gamjaFlower.className}`}>
        {children}
      </body>
    </html>
  );
}
