import Link from "next/link";

import { notFound } from "next/navigation";

import {
  buscarSelecaoPorId,
  todasSelecoes,
} from "@/data/copaData";

interface PaginaSelecaoProps {
  params: Promise<{
    id: string;
  }>;
}

export function generateStaticParams() {
  return todasSelecoes.map((selecao) => ({
    id: selecao.id,
  }));
}

export default async function PaginaSelecao({
  params,
}: PaginaSelecaoProps) {
  const { id } = await params;

  const selecao = buscarSelecaoPorId(id);

  if (!selecao) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* CABEÇALHO */}

      <section
        className="
          bg-gradient-to-br
          from-slate-950
          via-blue-950
          to-indigo-800
          px-4
          py-16
          text-white
        "
      >

        <div className="mx-auto max-w-6xl">

          <Link
            href="/"
            className="
              mb-8
              inline-flex
              rounded-xl
              border
              border-white/20
              bg-white/10
              px-4
              py-2
              font-bold
              transition
              hover:bg-white/20
            "
          >
            ⬅️ Voltar para a Home
          </Link>

          <div
            className="
              flex
              flex-col
              gap-5
              sm:flex-row
              sm:items-center
            "
          >

            <span className="text-8xl">
              {selecao.bandeira}
            </span>

            <div>

              <p
                className="
                  text-sm
                  font-black
                  uppercase
                  tracking-[0.2em]
                  text-amber-300
                "
              >
                Seleção participante
              </p>

              <h1
                className="
                  mt-2
                  text-4xl
                  font-black
                  sm:text-6xl
                "
              >
                {selecao.nome}
              </h1>

            </div>
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}

      <div
        className="
          mx-auto
          grid
          max-w-6xl
          gap-8
          px-4
          py-12
          lg:grid-cols-[1.1fr_1.9fr]
        "
      >

        <aside className="space-y-6">

          {/* HISTÓRIA */}

          <section
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <h2 className="text-xl font-black text-slate-950">
              Breve história
            </h2>

            <p
              className="
                mt-3
                leading-7
                text-slate-600
              "
            >
              {selecao.historia}
            </p>

          </section>

          {/* TÉCNICO */}

          <section
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <p
              className="
                text-sm
                font-bold
                uppercase
                tracking-wider
                text-slate-500
              "
            >
              Técnico
            </p>

            <p
              className="
                mt-2
                text-2xl
                font-black
                text-slate-950
              "
            >
              {selecao.tecnico}
            </p>

          </section>

          {/* TÍTULOS */}

          <section
            className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            "
          >

            <h2 className="text-xl font-black text-slate-950">
              Títulos mundiais
            </h2>

            {selecao.titulos.length > 0 ? (

              <div className="mt-4 flex flex-wrap gap-2">

                {selecao.titulos.map((ano) => (
                  <span
                    key={ano}
                    className="
                      rounded-full
                      bg-amber-400
                      px-4
                      py-2
                      text-sm
                      font-black
                      text-amber-950
                      shadow-sm
                    "
                  >
                    ⭐ {ano}
                  </span>
                ))}

              </div>

            ) : (

              <p className="mt-3 font-semibold text-slate-600">
                Em busca da primeira estrela
              </p>

            )}

          </section>

        </aside>

        {/* ESCALAÇÃO */}

        <section
          className="
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-6
            shadow-sm
          "
        >

          <div className="mb-6">

            <p
              className="
                text-sm
                font-bold
                uppercase
                tracking-wider
                text-slate-500
              "
            >
              Formação inicial
            </p>

            <h2
              className="
                mt-1
                text-3xl
                font-black
                text-slate-950
              "
            >
              Escalação - 11 jogadores
            </h2>

          </div>

          <div
            className="
              grid
              gap-3
              sm:grid-cols-2
              xl:grid-cols-3
            "
          >

            {selecao.escalacao.map((jogador) => (

              <div
                key={jogador}
                className="
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  p-4
                  font-semibold
                  text-slate-700
                "
              >
                ⚽ {jogador}
              </div>

            ))}

          </div>

        </section>

      </div>

    </main>
  );
}