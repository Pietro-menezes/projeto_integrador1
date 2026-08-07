// app/page.tsx
import { CardServico } from "@/components/CardServico";
import { CardServico2 } from "@/components/CardServico2";
import { CardServico3 } from "@/components/CardServico3";
export default function Home() {
  return (
    /* MISSÃO MAKER 6: Altere o fundo da página (bg-slate-50) para um que combine com sua marca */
    <div className="min-h-screen bg-slate-50 text-slate-900 p-8">
     
      {/* Cabeçalho do Site */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        {/* MISSÃO MAKER 7: Escolha um emoji adequado e invente um nome para a sua Empresa de TI */}
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
         🏋️‍♂️Pietro gym🏋️‍♂️
        </h1>
        {/* MISSÃO MAKER 8: Crie um slogan ou frase de efeito impactante para a sua marca */}
        <p className="text-slate-500 mt-2">
          Treine e deixe de ser frango
        </p>
      </header>

      {/* Grid de Conteúdo */}
      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* MISSÃO MAKER 9: Atualmente, todos os cards vão exibir o mesmo texto fixo.
            Seu desafio final é duplicar a chamada do componente para exibir 3 cards na tela.
            (Dica avançada: se quiser se desafiar, tente criar arquivos de componentes diferentes,
            como CardServicoOne, CardServicoTwo, para exibir textos diferentes em cada um!)
          */}
          <CardServico />
          <CardServico />
          <CardServico />
        </div>
      </main>
    </div>
  );
}