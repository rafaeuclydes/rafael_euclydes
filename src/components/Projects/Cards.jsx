import React from "react";
import {
  IoLogoGithub,
  IoArrowForwardOutline,
  IoArrowForwardCircle,
} from "react-icons/io5";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import "./Projects.css";
import "./Cards.css";
import miaucat from "../../assets/miaudex.png";

function Cards({ id, imagem, texto_imagem, titulo, descricao }) {
  return (
    <article className="projects__card">
      <div className="card">
        <div className="card__imagem">
          <img src={imagem} alt={texto_imagem} />
          <button className="card__icone">
            <IoArrowForwardCircle className="icone" />
          </button>
        </div>
        <div className="card__texto">
          <h2>{titulo}</h2>
          <p>{descricao}</p>
          <div className="card__tecnologias">
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
          <footer className="card__footer">
            <button>
              <IoLogoGithub className="icone__card" />
              Código
            </button>
            <button>
              Demo <FaArrowUpRightFromSquare className="icone__card" />
            </button>
          </footer>
        </div>
      </div>
    </article>
  );
}

export default Cards;
