import { Link, useNavigate } from "react-router-dom";
import { FaQuestionCircle } from "react-icons/fa";

const KumiteSelection = () => {
  const navigate = useNavigate();

  const handleSim = () => {
    navigate("/praticante-cg");
  };

  const handleNao = () => {
    navigate("/praticante-externo");
  };

  return (
    <div className="toten-screen">
      <div className="page page-center">

        <div className="page-icon">
          <FaQuestionCircle />
        </div>

        <h1>Confirmação</h1>

        <p className="instruction">
          Você é praticante ligado a Campo Grande?
          <br />
          (inclui a Sede Ipe, Aeroporto, Cuiaba, Corumba, Aquidauana, Tres Lagoas)
        </p>
        

        <div className="buttons-group">
          <button className="btn" onClick={handleSim}>
            Sim
          </button>

          <button className="btn secondary" onClick={handleNao}>
            Não
          </button>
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

export default KumiteSelection;
