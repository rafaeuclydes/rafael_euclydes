import { logo_claro } from "../../data/projetos";

function Header() {
  return (
    <header>
      <div>
        <img src={logo_claro} alt="" />
        <p>Rafael Euclydes</p>

        <nav>
          <a href="#about">Sobre</a>
          <a href="#project">Projetos</a>
          <a href="#skill">Skills</a>
          <a href="#contact">Contato</a>
        </nav>

        <button></button>
      </div>
    </header>
  );
}

export default Header;
