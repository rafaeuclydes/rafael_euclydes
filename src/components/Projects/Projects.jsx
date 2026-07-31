import React from "react";
import { projetos } from "../../data/projetos";
import Card from "./Cards";
import { IoLogoGithub } from "react-icons/io5";
import "./Projects.css";

function Projects() {
  return (
    <main id="project" className="projects">
      <div className="projects__principal">
        <div className="projects__textos">
          <p>Meus trabalhos</p>
          <h2>Projetos</h2>
          <hr />
        </div>
        <button>
          <IoLogoGithub className="projects__icone" />
          Ver todos no GitHub
        </button>
      </div>
      <section className="projects__cards">
        {projetos.map((projetos) => (
          <Card
            key={projetos.id}
            imagem={projetos.imagem}
            alt={projetos.texto_imagem}
            titulo={projetos.titulo}
            descricao={projetos.descricao}
          />
        ))}
      </section>
    </main>
  );
}

export default Projects;
