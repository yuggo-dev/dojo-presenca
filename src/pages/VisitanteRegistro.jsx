import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useVisitanteRegistro } from "../hooks/useVisitanteRegistro";

import "./css/VisitanteRegistro.css";

const VisitanteRegistro = () => {

  const navigate = useNavigate();
  const { registrar, loading } = useVisitanteRegistro();

  const [form, setForm] = useState({
    nome_completo: "",
    data_nascimento: "",
    apresentante: "",
    celular: "",
    endereco: ""
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!form.nome_completo || !form.data_nascimento) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    try {

      await registrar(form);
      navigate("/confirmado");

    } catch (err) {

      alert("Erro ao registrar visitante");

    }

  };

  return (
    <div className="toten-screen">

      <div className="page page-top" id="form-visitante">

        <h1>Registro de Visitante</h1>

        <p className="instruction">
          Por favor, preencha os dados abaixo.
        </p>

        <form className="form-visitante" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Nome completo</label>
            <input
              type="text"
              name="nome_completo"
              value={form.nome_completo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Data de nascimento</label>
            <input
              type="date"
              name="data_nascimento"
              value={form.data_nascimento}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Quem apresentou a Mahikari</label>
            <input
              type="text"
              name="apresentante"
              value={form.apresentante}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Celular</label>
            <input
              type="tel"
              name="celular"
              placeholder="(00) 00000-0000"
              value={form.celular}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Endereço</label>
            <input
              type="text"
              name="endereco"
              value={form.endereco}
              onChange={handleChange}
            />
          </div>

          <div className="buttons-group">

            <button
              type="submit"
              className="btn primary"
              disabled={loading}
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>

            <Link className="btn secondary" to="/nao-praticante">
              Cancelar
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
};

export default VisitanteRegistro;