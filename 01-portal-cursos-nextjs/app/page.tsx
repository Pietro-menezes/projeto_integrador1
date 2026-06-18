import { CursoProps } from '@/types/curso';
import { CardCurso } from '@/components/CardCurso';
export default function Home() {
  // Array de objetos simulando o retorno que virá do banco PostgreSQL via Prisma
  const trilhaTI: CursoProps[] = [
    { id: '1', titulo: "Excel Avançado com Dashboards", cargaHoraria: 40, area: "TI", modalidade: "Livre", formato: "EAD", preco: 250 },
    { id: '2', titulo: "Técnico em Informática para Internet", cargaHoraria: 1200, area: "TI", modalidade: "Técnico", formato: "Presencial", programa: "PSG" },
    { id: '3', titulo: "Análise e Desenvolvimento de Sistemas", cargaHoraria: 2000, area: "TI", modalidade: "Graduação", formato: "EAD", preco: 12000 },
    { id: '4', titulo: "Especialização em Cyber Security", cargaHoraria: 360, area: "TI", modalidade: "Pós-Graduação", formato: "Presencial", preco: 8000 },
    { id: '5', titulo: "Programador Web", cargaHoraria: 240, area: "TI", modalidade: "Livre", formato: "Presencial", programa: "Aprendizagem" }
  ];
  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <header className="max-w-5xl mx-auto mb-10">
        <h1 className="text-3xl font-black text-slate-950 tracking-tight"> Portal de Trilhas • Senac PR</h1>
        <p className="text-slate-500 mt-1">Catálogo dinâmico alimentado por Server Components do Next.js.</p>
      </header>
      <main className="max-w-5xl mx-auto">
        {/* Grid para visualização web: divide o layout em 2 colunas em telas médias e 3 colunas em telas cheias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trilhaTI.map((item) => (
            // Injetamos o item na propriedade do card e mapeamos a key obrigatória com o ID do dado
            <CardCurso key={item.id} curso={item} />
          ))}
        </div>
      </main>
    </div>
  );
}
