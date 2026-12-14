import profissionais from "@/data/profissionais.json";

export type Perfil = (typeof profissionais)[number];
export const areas = [...new Set(profissionais.map(p => p.area))];

function normalizar(texto: string) {
  return texto.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function buscar(termo: string, area: string, modo: string) {
  const consulta = normalizar(termo);
  return profissionais.filter(p =>
    (!area || p.area === area) &&
    (!modo || p.modo === modo) &&
    normalizar([p.nome, p.cidade, p.area].join(" ")).includes(consulta)
  );
}
