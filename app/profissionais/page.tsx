import Busca from "@/components/Busca";

export const metadata = { title: "Meu espaço de cuidado" };

export default function Profissionais() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <Busca />
    </main>
  );
}
