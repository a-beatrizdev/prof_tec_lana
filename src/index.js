import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

import profissionalMarcos from "./images/profissional.marcos.jpg";

const profissionais = {
  joana: "Profissional Joana",
  marcos: "Profissional Marcos",
  especialista: "Especialista em Saúde",
};

function estiloTitulo() {
  return {
    color: "var(--cor-titulo)",
    fontSize: "28px",
    marginBottom: "12px",
  };
}

function TecLana() {
  const [fonte, setFonte] = useState("normal");
  const [altoContraste, setAltoContraste] = useState(false);
  const [reduzirMovimento, setReduzirMovimento] = useState(false);

  useEffect(() => {
    const configuracoesSalvas = JSON.parse(
      localStorage.getItem("acessibilidade") || "{}"
    );

    if (configuracoesSalvas.fonte) {
      setFonte(configuracoesSalvas.fonte);
    }

    if (configuracoesSalvas.altoContraste) {
      setAltoContraste(configuracoesSalvas.altoContraste);
    }

    if (configuracoesSalvas.reduzirMovimento) {
      setReduzirMovimento(configuracoesSalvas.reduzirMovimento);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "acessibilidade",
      JSON.stringify({
        fonte,
        altoContraste,
        reduzirMovimento,
      })
    );
  }, [fonte, altoContraste, reduzirMovimento]);

  const classesPagina = [
    "pagina",
    `fonte-${fonte}`,
    altoContraste ? "alto-contraste" : "",
    reduzirMovimento ? "reduzir-movimento" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classesPagina}>
      {/* Acessibilidade: permite pular diretamente para o conteúdo */}
      <a href="#conteudo-principal" className="link-pular-conteudo">
        Pular para o conteúdo principal
      </a>

      {/* PAINEL DE ACESSIBILIDADE */}
      <aside
        className="painel-acessibilidade"
        aria-label="Opções de acessibilidade"
      >
        <span className="titulo-acessibilidade">
          Acessibilidade
        </span>

        {/* 1 - TAMANHO DA FONTE */}
        <div className="controle-acessibilidade">
          <span id="texto-fonte">Tamanho do texto:</span>

          <button
            type="button"
            onClick={() => setFonte("pequena")}
            aria-label="Diminuir tamanho do texto"
            aria-pressed={fonte === "pequena"}
          >
            A-
          </button>

          <button
            type="button"
            onClick={() => setFonte("normal")}
            aria-label="Usar tamanho normal do texto"
            aria-pressed={fonte === "normal"}
          >
            A
          </button>

          <button
            type="button"
            onClick={() => setFonte("grande")}
            aria-label="Aumentar tamanho do texto"
            aria-pressed={fonte === "grande"}
          >
            A+
          </button>
        </div>

        {/* 2 - ALTO CONTRASTE */}
        <button
          type="button"
          className="botao-acessibilidade"
          onClick={() => setAltoContraste(!altoContraste)}
          aria-pressed={altoContraste}
          aria-label="Ativar ou desativar alto contraste"
        >
          🌓 Alto contraste
        </button>

        {/* 3 - REDUZIR MOVIMENTO */}
        <button
          type="button"
          className="botao-acessibilidade"
          onClick={() => setReduzirMovimento(!reduzirMovimento)}
          aria-pressed={reduzirMovimento}
          aria-label="Ativar ou desativar redução de movimentos"
        >
          ⏸ Reduzir movimentos
        </button>
      </aside>

      <header className="cabecalho">
        <div className="logo" aria-label="Logo JTG">
          JTG
        </div>

        <div>
          <h1>JAYTech Girls</h1>

          <p>
            Tecnologia, inovação e transformação
          </p>
        </div>
      </header>

      <section
        className="apresentacao"
        aria-labelledby="titulo-apresentacao"
      >
        <span className="subtitulo">
          TECNOLOGIA QUE TRANSFORMA
        </span>

        <h2
          id="titulo-apresentacao"
          style={estiloTitulo()}
        >
          Conhecimento que cria o futuro
        </h2>

        <p>
          A tecnologia está presente em todos os lugares,
          transformando ideias em soluções e tornando
          nosso mundo cada vez mais conectado.
        </p>
      </section>

      <main
        id="conteudo-principal"
        className="cards"
        tabIndex="-1"
      >
        <article className="card">
          <div className="imagem-card">
            <img
              src="/profissional.joana.jpg"
              alt="Profissional Joana"
            />
          </div>

          <div className="conteudo-card">
            <span className="numero" aria-hidden="true">
              01
            </span>

            <h2>{profissionais.joana}</h2>

            <p>
              A tecnologia permite criar soluções
              inovadoras para melhorar processos,
              facilitar tarefas e transformar vidas.
            </p>

            <button
              type="button"
              aria-label="Conheça o projeto JAYTech Girls"
            >
              JAYTech Girls
            </button>
          </div>
        </article>

        <article className="card destaque">
          <div className="imagem-card">
            <img
              src={profissionalMarcos}
              alt="Profissional Marcos"
            />
          </div>

          <div className="conteudo-card">
            <span className="numero" aria-hidden="true">
              02
            </span>

            <h2>{profissionais.marcos}</h2>

            <p>
              Inovar é transformar desafios em
              oportunidades e utilizar a tecnologia
              para construir novas possibilidades.
            </p>

            <button
              type="button"
              aria-label="Saiba mais sobre inovação"
            >
              INOVAR
            </button>
          </div>
        </article>

        <article className="card">
          <div className="imagem-card">
            <img
              src="https://www.saudeid.com.br/_next/image?url=https%3A%2F%2Fd3mzk7jodyjkd8.cloudfront.net%2F4_motivos_para_procurar_um_medico_clinico_geral_3c6a60f3af_b845e5366c.jpg&w=640&q=75"
              alt="Profissional da área da saúde"
            />
          </div>

          <div className="conteudo-card">
            <span className="numero" aria-hidden="true">
              03
            </span>

            <h2>{profissionais.especialista}</h2>

            <p>
              Informação e tecnologia caminham juntas
              para criar um futuro mais inteligente,
              conectado e acessível.
            </p>

            <button
              type="button"
              aria-label="Conhecer o conteúdo sobre tecnologia e saúde"
            >
              CONHECER
            </button>
          </div>
        </article>
      </main>

      <section
        className="frases"
        aria-label="Frases sobre tecnologia"
      >
        <div className="frase">
          <strong aria-hidden="true">01</strong>

          <h3>IDEIAS CRIAM MUDANÇAS</h3>

          <p>
            Toda grande transformação começa
            com uma boa ideia.
          </p>
        </div>

        <div className="frase">
          <strong aria-hidden="true">02</strong>

          <h3>TECNOLOGIA É FUTURO</h3>

          <p>
            Inovar hoje é construir o amanhã.
          </p>
        </div>

        <div className="frase">
          <strong aria-hidden="true">03</strong>

          <h3>O FUTURO COMEÇA AGORA</h3>

          <p>
            Use a tecnologia para transformar
            possibilidades em realidade.
          </p>
        </div>
      </section>

      <footer>
        <strong>JAYTech Girls</strong>

        <p>
          Tecnologia, criatividade e inovação.
        </p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <TecLana />
  </React.StrictMode>
);
