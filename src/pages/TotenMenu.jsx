import { Link } from "react-router-dom";
import "./css/TotenMenu.css";

const TotenMenu = () => {
  return (
    <div className="toten-screen">
      <div className="page page-center" id="menu">
        <div className="icon-welcome">✨</div>

        <h1>Sukyo Mahikari Campo Grande</h1>

        <p className="institution">Que bom que você chegou!</p>
        <p className="institution">Seja bem-vindo!</p>

        <p className="instruction">
          Selecione uma opção para continuar.
        </p>

        <div className="buttons-group">
          <Link className="btn" to="/tipo">
            Sou Praticante
          </Link>

          <Link className="btn secondary" to="/nao-praticante">
            Não Sou Praticante
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TotenMenu;
