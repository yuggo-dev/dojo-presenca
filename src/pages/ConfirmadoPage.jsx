import { Link } from "react-router-dom";
import "./css/ConfirmadoPage.css";

const ConfirmadoPage = () => {
  return (
    <div className="toten-screen confirmado">
      <div className="page page-center confirmado-page">
        <div className="icon-confirmado">✓</div>

        <h1>Presença Confirmada!</h1>

        <p className="instruction">
          Obrigado por registrar sua presença.
        </p>

        <p className="mensagem-final">
          Que bom que você veio!
        </p>

        <div className="buttons-group">
          <Link className="btn" to="/">
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfirmadoPage;
