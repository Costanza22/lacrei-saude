import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Providers from "@/lib/providers";
import StyledComponentsRegistry from "@/lib/registry";
import localFont from "next/font/local";
import "./globals.css";

const nunito = localFont({
  src: "../node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
  weight: "200 1000",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: { default: "Lacrei Saúde", template: "%s | Lacrei Saúde" },
  description: "Encontre profissionais de saúde que respeitam sua identidade. Projeto demonstrativo.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={nunito.className}>
        <StyledComponentsRegistry>
          <Providers>
            <Header />
            {children}
            <Footer />
          </Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
