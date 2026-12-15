"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import { theme } from "@/styles/theme";

type Preferencias = {
  area: string;
  modo: string;
  setArea: (area: string) => void;
  setModo: (modo: string) => void;
};

const Contexto = createContext<Preferencias | null>(null);

export function usePreferencias() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("Use o componente dentro de Providers");
  return valor;
}

export default function Providers({ children }: { children: ReactNode }) {
  // Só a navegação interna preserva as escolhas. Não vão para a URL.
  const [area, setArea] = useState("");
  const [modo, setModo] = useState("");
  return (
    <ThemeProvider theme={theme}>
      <Contexto.Provider value={{ area, modo, setArea, setModo }}>
        {children}
      </Contexto.Provider>
    </ThemeProvider>
  );
}
