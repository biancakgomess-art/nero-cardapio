"use client";

import { useEffect, useState, createElement } from "react";

type Prato = {
  nome: string;
  categoria: string;
  descricao: string;
  ingredientes: string;
  preco: string;
  imagem: string;
  video: string;
};

const pratos: Prato[] = [
  {
    nome: "NERO Burger",
    categoria: "Destaques",
    descricao: "O clássico elevado a outro nível.",
    ingredientes: "Pão brioche, blend bovino, queijo, cebola caramelizada e molho especial da casa.",
    preco: "R$ 48,90",
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    video: "/hamburguer.mp4",
  },
  {
    nome: "Risoto Trufado",
    categoria: "Destaques",
    descricao: "Cremoso, delicado e intenso.",
    ingredientes: "Arroz arbóreo, parmesão, cogumelos e azeite trufado.",
    preco: "R$ 59,90",
    imagem: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900",
    video: "/risoto.mp4",
  },
  {
    nome: "Bruschetta",
    categoria: "Entradas",
    descricao: "Uma entrada cheia de personalidade.",
    ingredientes: "Pão artesanal, tomate fresco, manjericão e azeite.",
    preco: "R$ 29,90",
    imagem: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=900",
    video: "/bruschetta.mp4",
  },
  {
    nome: "Brownie Nero",
    categoria: "Sobremesas",
    descricao: "O final perfeito para a experiência.",
    ingredientes: "Brownie de chocolate, calda e sorvete de creme.",
    preco: "R$ 27,90",
    imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
    video: "/brownie.mp4",
  },
];

export default function Home() {
  const [categoria, setCategoria] = useState("Todos");
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null);
  const [modo, setModo] = useState("video");
  const [modeloPronto, setModeloPronto] = useState(false);
  const [erroModelo, setErroModelo] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarModelo() {
      try {
        if (!customElements.get("model-viewer")) {
          let script = document.querySelector(
            'script[src*="model-viewer.min.js"]'
          ) as HTMLScriptElement | null;

          if (!script) {
            script = document.createElement("script");
            script.type = "module";
            script.src =
              "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
            document.head.appendChild(script);
          }

          await customElements.whenDefined("model-viewer");
        }

        if (ativo) setModeloPronto(true);
      } catch {
        if (ativo) setErroModelo(true);
      }
    }

    carregarModelo();

    return () => {
      ativo = false;
    };
  }, []);

  const categorias = ["Todos", "Destaques", "Entradas", "Sobremesas"];

  const pratosFiltrados =
    categoria === "Todos"
      ? pratos
      : pratos.filter((prato) => prato.categoria === categoria);

  function abrirPrato(prato: Prato) {
    setPratoSelecionado(prato);
    setModo("video");
  }

  function abrirCardapio() {
    document.getElementById("cardapio")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  const visualizador3D = createElement("model-viewer" as any, {
    src: "/hamburguer-3d.glb",
    alt: "Modelo 3D de um hambúrguer",
    "camera-controls": true,
    "auto-rotate": true,
    "rotation-per-second": "20deg",
    "shadow-intensity": "1",
    "environment-image": "neutral",
    ar: true,
    "ar-modes": "webxr scene-viewer quick-look",
    "ar-scale": "auto",
    style: {
      width: "100%",
      height: "380px",
      backgroundColor: "#090909",
      borderRadius: "12px",
    },
  });

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-16">
        <div className="text-2xl font-semibold tracking-[0.35em] text-[#d5b36a]">
          NERO<span className="text-white">.</span>
        </div>
        <button
          onClick={abrirCardapio}
          className="border border-[#d5b36a] px-5 py-2 text-xs tracking-[0.2em] text-[#d5b36a]"
        >
          VER CARDÁPIO
        </button>
      </header>

      <section
        className="relative flex min-h-[520px] items-center bg-cover bg-center px-7 md:px-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,.94), rgba(0,0,0,.35)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800')",
        }}
      >
        <div className="max-w-xl py-24">
          <p className="mb-5 text-xs tracking-[0.45em] text-[#d5b36a]">
            UMA EXPERIÊNCIA À MESA
          </p>
          <h1 className="mb-6 text-5xl font-light leading-tight md:text-7xl">
            Muito além
            <br />
            do sabor.
          </h1>
          <p className="mb-9 max-w-md text-sm leading-7 text-white/70">
            Descubra uma nova maneira de conhecer cada detalhe dos nossos pratos.
          </p>
          <button
            onClick={abrirCardapio}
            className="bg-[#d5b36a] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-black"
          >
            CONHECER O CARDÁPIO
          </button>
        </div>
      </section>

      <section className="px-6 py-20 text-center md:px-20">
        <p className="mb-4 text-xs tracking-[0.4em] text-[#d5b36a]">
          NOSSA ESSÊNCIA
        </p>
        <h2 className="mb-5 text-3xl font-light md:text-4xl">
          Cada detalhe importa.
        </h2>
        <p className="mx-auto max-w-xl text-sm leading-7 text-white/55">
          Ingredientes selecionados, sabores marcantes e uma experiência
          pensada para despertar os sentidos.
        </p>
      </section>

      <section id="cardapio" className="px-6 pb-24 md:px-16">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs tracking-[0.4em] text-[#d5b36a]">
            DESCUBRA NOSSOS SABORES
          </p>
          <h2 className="text-4xl font-light">Nosso cardápio</h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categorias.map((item) => (
            <button
              key={item}
              onClick={() => setCategoria(item)}
              className={`px-5 py-2 text-xs tracking-wider ${
                categoria === item
                  ? "bg-[#d5b36a] text-black"
                  : "border border-white/20 text-white/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mx-auto grid max-w-6xl gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {pratosFiltrados.map((prato) => (
            <article
              key={prato.nome}
              className="overflow-hidden border border-white/10 bg-[#111]"
            >
              <img
                src={prato.imagem}
                alt={prato.nome}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#d5b36a]">
                  {prato.categoria}
                </p>
                <h3 className="mb-2 text-xl font-medium">{prato.nome}</h3>
                <p className="mb-5 min-h-10 text-sm text-white/50">
                  {prato.descricao}
                </p>
                <div className="mb-5 text-lg text-[#d5b36a]">
                  {prato.preco}
                </div>
                <button
                  onClick={() => abrirPrato(prato)}
                  className="w-full border border-[#d5b36a] py-3 text-xs tracking-[0.15em] text-[#d5b36a]"
                >
                  CONHECER O PRATO
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 px-6 py-20 text-center">
        <p className="mb-4 text-xs tracking-[0.4em] text-[#d5b36a]">
          NERO EXPERIENCE
        </p>
        <h2 className="text-3xl font-light md:text-4xl">
          O sabor está nos detalhes.
        </h2>
      </section>

      <footer className="px-6 py-8 text-center text-[10px] tracking-[0.3em] text-white/35">
        NERO · CARDÁPIO DEMONSTRATIVO
      </footer>

      {pratoSelecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/95 p-4"
          onClick={() => setPratoSelecionado(null)}
        >
          <div
            className="my-auto w-full max-w-2xl border border-white/10 bg-[#111] p-5 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs tracking-[0.3em] text-[#d5b36a]">
                NERO EXPERIENCE
              </p>
              <button
                onClick={() => setPratoSelecionado(null)}
                className="text-2xl text-white/60"
              >
                ×
              </button>
            </div>

            <h2 className="mb-2 text-3xl font-light">
              {pratoSelecionado.nome}
            </h2>
            <p className="mb-5 text-sm text-white/55">
              {pratoSelecionado.descricao}
            </p>

            {pratoSelecionado.nome === "NERO Burger" && (
              <div className="mb-5 flex gap-3">
                <button
                  onClick={() => setModo("video")}
                  className={`flex-1 border py-3 text-xs tracking-wider ${
                    modo === "video"
                      ? "border-[#d5b36a] bg-[#d5b36a] text-black"
                      : "border-white/20 text-white"
                  }`}
                >
                  VÍDEO
                </button>
                <button
                  onClick={() => setModo("3d")}
                  className={`flex-1 border py-3 text-xs tracking-wider ${
                    modo === "3d"
                      ? "border-[#d5b36a] bg-[#d5b36a] text-black"
                      : "border-white/20 text-white"
                  }`}
                >
                  VER EM 3D
                </button>
              </div>
            )}

            <div className="mb-6 overflow-hidden rounded-lg bg-[#090909]">
              {pratoSelecionado.nome === "NERO Burger" && modo === "3d" ? (
                <div className="min-h-[380px]">
                  {modeloPronto ? (
                    visualizador3D
                  ) : erroModelo ? (
                    <div className="flex min-h-[380px] items-center justify-center p-6 text-center text-sm text-white/60">
                      Não foi possível carregar o visualizador 3D. Verifique
                      sua conexão com a internet.
                    </div>
                  ) : (
                    <div className="flex min-h-[380px] items-center justify-center text-sm text-white/60">
                      Carregando modelo 3D...
                    </div>
                  )}
                </div>
              ) : (
                <video
                  key={pratoSelecionado.video}
                  src={pratoSelecionado.video}
                  controls
                  playsInline
                  className="max-h-[75vh] w-full object-contain"
                />
              )}
            </div>

            {pratoSelecionado.nome === "NERO Burger" && modo === "3d" && (
              <p className="mb-5 text-center text-xs text-white/50">
                Arraste para girar o hambúrguer e use os dedos para aproximar.
              </p>
            )}

            <p className="mb-3 text-xs tracking-[0.2em] text-[#d5b36a]">
              INGREDIENTES
            </p>
            <p className="mb-6 text-sm leading-7 text-white/65">
              {pratoSelecionado.ingredientes}
            </p>

            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-sm text-white/50">Valor do prato</span>
              <span className="text-2xl text-[#d5b36a]">
                {pratoSelecionado.preco}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}