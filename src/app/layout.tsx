import type { Metadata } from "next";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets : ["latin"],
  display : "swap",
  variable : "--font-inter"
});

const playfair = Playfair_Display({
  subsets : ["latin"],
  display : "swap",
  variable : "--font-playfair"
})

export const metadata: Metadata = {
  title: "Freelancer CRM - All-in-one CRM for freelancer",
  description: "Automate your clients relationship - streamline payment - grow your freelancer business on autopilot",
  icons : {
    icon : {
      url : "/logo.svg"
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
