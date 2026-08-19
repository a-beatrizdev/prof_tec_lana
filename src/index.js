import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

import profissionalMarcos from "./images/profissional.marcos.jpg";

const profissionais = {
  joana: "Profissional Joana",
  marcos: "Profissional Marcos",
  especialista: "Especialista em Saúde"
};

function estiloTitulo() {
  return {
    color: "#68452f",
    fontSize: "28px",
    marginBottom: "12px"
  };
}

function TecLana() {
  return (
    <div className="pagina">

      <header className="cabecalho">

        <div className="logo">
          JTG
        </div>

        <div>
          <h1> JAYTech Girls </h1>

          <p>
            Tecnologia, inovação e transformação
          </p>
        </div>

      </header>

      <section className="apresentacao">

        <span className="subtitulo">
          TECNOLOGIA QUE TRANSFORMA
        </span>

        <h2 style={estiloTitulo()}>
          Conhecimento que cria o futuro
        </h2>

        <p>
          A tecnologia está presente em todos os lugares,
          transformando ideias em soluções e tornando
          nosso mundo cada vez mais conectado.
        </p>

      </section>

      <main className="cards">

        <article className="card">

          <div className="imagem-card">

            <img
              src="/profissional.joana.jpg"
              alt="Profissional Joana"
            />

          </div>

          <div className="conteudo-card">

            <span className="numero">
              01
            </span>

            <h2>
              {profissionais.joana}
            </h2>

            <p>
              A tecnologia permite criar soluções
              inovadoras para melhorar processos,
              facilitar tarefas e transformar vidas.
            </p>

            <button>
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

            <span className="numero">
              02
            </span>

            <h2>
              {profissionais.marcos}
            </h2>

            <p>
              Inovar é transformar desafios em
              oportunidades e utilizar a tecnologia
              para construir novas possibilidades.
            </p>

            <button>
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

            <span className="numero">
              03
            </span>

            <h2>
              {profissionais.especialista}
            </h2>

            <p>
              Informação e tecnologia caminham juntas
              para criar um futuro mais inteligente,
              conectado e acessível.
            </p>

            <button>
              CONHECER
            </button>

          </div>

        </article>

      </main>


      <section className="frases">

        <div className="frase">

          <strong>01</strong>

          <h3>
            IDEIAS CRIAM MUDANÇAS
          </h3>

          <p>
            Toda grande transformação começa
            com uma boa ideia.
          </p>

        </div>


        <div className="frase">

          <strong>02</strong>

          <h3>
            TECNOLOGIA É FUTURO
          </h3>

          <p>
            Inovar hoje é construir o amanhã.
          </p>

        </div>


        <div className="frase">

          <strong>03</strong>

          <h3>
            O FUTURO COMEÇA AGORA
          </h3>

          <p>
            Use a tecnologia para transformar
            possibilidades em realidade.
          </p>

        </div>

      </section>


      <footer>

        <strong>
           JAYTech Girls
        </strong>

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