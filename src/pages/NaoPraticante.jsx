import { Link } from "react-router-dom";
import "./css/NaoPraticante.css";
import { SlPeople } from "react-icons/sl";


const NaoPraticante = () => {
  return (
    <div className="toten-screen">
      <div className="page page-center">

        <div className="page-icon">
          <SlPeople  />
        </div>

        <h1>Bem-vindo!</h1>

        <p className="instruction">
          Você já esteve aqui antes?
        </p>

        <div className="buttons-group">
          <Link className="btn" to="/visitante/selecionar">
            Sim, eu já estive aqui outras vezes!
            
          </Link>

          <Link className="btn" to="/visitante/primeira-vez">
            Não! Primeira vez!
          </Link>
        </div>

        <div className="buttons-group">
          <Link className="btn secondary" to="/">
            Voltar
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NaoPraticante;
