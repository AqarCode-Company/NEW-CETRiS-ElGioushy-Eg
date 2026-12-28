import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/features/site/components/DemoProvider";
import { StoreShell } from "@/features/site/components/StoreShell";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  // The first page is Arabic; English visitors fetch this file when it is used.
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://new-cetris.vercel.app"),
  title: "NEW CETRiS | منظف متعدد الاستخدامات",
  description: "تعرّف على NEW CETRiS من الجيوشي للمنظفات الصناعية.",
  applicationName: "NEW CETRiS",
  openGraph: {
    title: "NEW CETRiS",
    description: "منظف متعدد الاستخدامات من الجيوشي للمنظفات الصناعية.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" suppressHydrationWarning className={`${cairo.variable} ${jakarta.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var r=document.documentElement,t=localStorage.getItem("new-cetris-theme"),l=localStorage.getItem("new-cetris-locale");r.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(l==="ar"||l==="en"){r.lang=l;r.dir=l==="ar"?"rtl":"ltr"}if(l==="en"){r.dataset.localePending="";setTimeout(function(){delete r.dataset.localePending},3000)}}catch(e){document.documentElement.dataset.theme="light"}',
          }}
        />
      </head>
      <body>
        <DemoProvider>
          <StoreShell>{children}</StoreShell>
        </DemoProvider>
      </body>
    </html>
  );
}
