import CardGrupo from "@/components/CardGrupo";
import CardJogo from "@/components/CardJogo";
import CardSede from "@/components/CardSede";

import {
  dadosSedes,
  listaGrupos,
  listaJogos,
} from "@/data/copaData";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* =========================
          HEADER
      ========================= */}

      <header
        className="
          sticky
          top-0
          z-50
          border-b
          border-white/10
          bg-slate-950/95
          px-4
          py-4
          text-white
          backdrop-blur
        "
      >
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
            gap-4
          "
        >
          <h1 className="text-lg font-black sm:text-2xl">
            Copa do Mundo 2026
          </h1>

          <nav
            className="
              hidden
              gap-5
              text-sm
              font-semibold
              md:flex
            "
          >
            <a
              href="#sedes"
              className="hover:text-amber-300"
            >
              Sedes
            </a>

            <a
              href="#grupos"
              className="hover:text-amber-300"
            >
              Grupos
            </a>

            <a
              href="#jogos"
              className="hover:text-amber-300"
            >
              Jogos
            </a>

            <a
              href="#contato"
              className="hover:text-amber-300"
            >
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* =========================
          BANNER
      ========================= */}

      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-blue-950
          via-indigo-800
          to-emerald-700
          px-4
          py-24
          text-white
        "
      >
        <div
          className="
            absolute
            -left-20
            top-0
            h-72
            w-72
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div
          className="
            absolute
            -right-20
            bottom-0
            h-72
            w-72
            rounded-full
            bg-amber-300/20
            blur-3xl
          "
        />

        <div className="relative mx-auto max-w-7xl">

          <span
            className="
              mb-5
              inline-block
              rounded-full
              border
              border-white/25
              bg-white/10
              px-4
              py-2
              text-sm
              font-bold
            "
          >
            🇨🇦 Canadá • 🇲🇽 México • 🇺🇸 EUA
          </span>

          <h2
            className="
              max-w-4xl
              text-4xl
              font-black
              leading-tight
              sm:text-6xl
            "
          >
            Cada jogo é uma história, cada jogador um herói.
          </h2>

          <p
            className="
              mt-6
              max-w-2xl
              text-lg
              leading-8
              text-white/85
            "
          >
            Explore as sedes, conheça os grupos,
            acompanhe os jogos e acesse a página
            exclusiva de cada seleção participante
            da Copa do Mundo 2026.
          </p>

          <a
            href="#grupos"
            className="
              mt-8
              inline-block
              rounded-xl
              bg-amber-400
              px-6
              py-3
              font-black
              text-slate-950
              transition
              hover:bg-amber-300
            "
          >
            Explorar grupos ↓
          </a>
        </div>
      </section>

      {/* =========================
          SEÇÃO 1 - SEDES
      ========================= */}

      <section
        id="sedes"
        className="
          mx-auto
          max-w-7xl
          px-4
          py-16
        "
      >
        <div className="mb-8">

          <span
            className="
              text-sm
              font-black
              uppercase
              tracking-[0.2em]
              text-amber-600
            "
          >
            Seção 1
          </span>

          <h2 className="mt-2 text-3xl font-black">
            As Sedes
          </h2>

        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {dadosSedes.map((sede) => (
            <CardSede
              key={sede.id}
              sede={sede}
            />
          ))}

        </div>
      </section>

      {/* =========================
          SEÇÃO 2 - GRUPOS
      ========================= */}

      <section
        id="grupos"
        className="bg-slate-100"
      >
        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-16
          "
        >

          <div className="mb-8">

            <span
              className="
                text-sm
                font-black
                uppercase
                tracking-[0.2em]
                text-amber-600
              "
            >
              Seção 2
            </span>

            <h2 className="mt-2 text-3xl font-black">
              Os Grupos
            </h2>

            <p className="mt-2 text-slate-600">
              Clique em uma seleção para visualizar
              seus detalhes.
            </p>

          </div>

          <div
            className="
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >

            {listaGrupos.map((grupo) => (
              <CardGrupo
                key={grupo.id}
                grupo={grupo}
              />
            ))}

          </div>
        </div>
      </section>

      {/* =========================
          SEÇÃO 3 - JOGOS
      ========================= */}

      <section
        id="jogos"
        className="
          mx-auto
          max-w-7xl
          px-4
          py-16
        "
      >

        <div className="mb-8">

          <span
            className="
              text-sm
              font-black
              uppercase
              tracking-[0.2em]
              text-amber-600
            "
          >
            Seção 3
          </span>

          <h2 className="mt-2 text-3xl font-black">
            Últimos Jogos & Resultados
          </h2>

        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {listaJogos.map((jogo) => (
            <CardJogo
              key={jogo.id}
              jogo={jogo}
            />
          ))}

        </div>
      </section>

      {/* =========================
          SEÇÃO 4
          CONTATO E TRANSMISSÃO
      ========================= */}

      <section
        id="contato"
        className="bg-slate-950 text-white"
      >

        <div
          className="
            mx-auto
            max-w-7xl
            px-4
            py-16
          "
        >

          <div className="mb-8">

            <span
              className="
                text-sm
                font-black
                uppercase
                tracking-[0.2em]
                text-amber-400
              "
            >
              Seção 4
            </span>

            <h2 className="mt-2 text-3xl font-black">
              Contato e Transmissão
            </h2>

          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {/* MAPA */}

            <div
              className="
                overflow-hidden
                rounded-2xl
                bg-slate-900
                p-2
                shadow-xl
              "
            >

              <iframe
                title="Mapa do estádio"
                src="https://www.google.com/maps?q=MetLife%20Stadium&output=embed"
                width="100%"
                height="360"
                loading="lazy"
                className="rounded-xl border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            {/* TRANSMISSÃO */}

            <div
              className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                p-8
              "
            >

              <h3 className="text-2xl font-black">
                Onde acompanhar
              </h3>

              <p
                className="
                  mt-3
                  leading-7
                  text-slate-300
                "
              >
                Links úteis para informações,
                notícias e transmissão da Copa do
                Mundo.
              </p>

              <div className="mt-6 grid gap-3">

                <a
                  href="https://www.fifa.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    rounded-xl
                    bg-white
                    px-5
                    py-4
                    font-bold
                    text-slate-950
                    transition
                    hover:bg-amber-300
                  "
                >
                  🌐 Site oficial da FIFA
                </a>

                <a
                  href="https://globoplay.globo.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    rounded-xl
                    border
                    border-slate-700
                    px-5
                    py-4
                    font-bold
                    transition
                    hover:border-amber-400
                    hover:text-amber-300
                  "
                >
                  📺 Globoplay
                </a>

                <a
                  href="https://www.youtube.com/@CazeTV"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    rounded-xl
                    border
                    border-slate-700
                    px-5
                    py-4
                    font-bold
                    transition
                    hover:border-amber-400
                    hover:text-amber-300
                  "
                >
                  ▶️ CazéTV
                </a>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer
        className="
          bg-black
          px-4
          py-6
          text-center
          text-sm
          text-slate-400
        "
      >
        © 2026 Dashboard Copa do Mundo.
        Projeto acadêmico desenvolvido com Next.js,
        TypeScript e Tailwind CSS.
      </footer>

    </main>
  );
}
