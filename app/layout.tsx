import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "@/lib/providers";

import StyledComponentsRegistry from "../lib/registry";

import "./globals.css";

export const metadata: Metadata = {
  title: "Lacrei Saúde",
  description:
    "Encontre profissionais de saúde que respeitam sua identidade.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
  <StyledComponentsRegistry>
    <Providers>
      {children}
    </Providers>
  </StyledComponentsRegistry>
</body>
    </html>
  );
}