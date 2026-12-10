import "./globals.css";
import type { Metadata } from "next";
import { ReduxProvider } from "./providers";
import {Syncopate, Fredoka} from "next/font/google"
import { Toaster } from "sonner";
import Bootstrap from "@/components/others/bootstrap";

export const metadata: Metadata = {
  title: "Doozy",
  description: "An user friendly task manager",
};

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

const syncopate = Syncopate({
    subsets: ['latin'],
    weight: ['400', '700'],
    variable: '--font-syncopate',
})

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className={`${syncopate.variable} ${fredoka.variable}`}>
        <ReduxProvider>
          <Bootstrap/>
          <Toaster richColors expand={false} visibleToasts={3} position='top-center'/>
          <main className="w-full h-dvh bg-[#FFFAF3] text-neutral-100">
            {children}
          </main>
        </ReduxProvider>
      </body>
    </html>
  );
}
