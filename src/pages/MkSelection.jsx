import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { FaUserCircle } from "react-icons/fa";

import { useMk } from "../hooks/useMk";

const MkSelection = () => {

  const { visitantes, buscar, confirmar } = useMk();

  const [termo, setTermo] = useState("");
  const [listaVisivel, setListaVisivel] = useState(false);
  const [visitanteSelecionado, setVisitanteSelecionado] = useState(null);

  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const [overlayStyle, setOverlayStyle] = useState({
    top: 0,
    left: 0,
    width: 0
  });

  const navigate = useNavigate();

  /*
  SELECIONAR
  */
  const handleSelecionar = (visitante) => {
    setTermo(visitante.nome);
    setVisitanteSelecionado(visitante);
    setListaVisivel(false);
  };

  /*
  CONFIRMAR
  */
  const handleConfirmar = async (e) => {

    e.preventDefault();

    if (!termo) {
      alert("Digite seu nome.");
      return;
    }

    try {

      await confirmar(termo, visitanteSelecionado);
      navigate("/confirmado");

    } catch (err) {

      console.error(err);
      alert("Erro ao registrar");

    }

  };

  /*
  INPUT CHANGE (🔥 principal mudança)
  */
  const handleChange = async (e) => {

    const valor = e.target.value;

    setTermo(valor);
    setVisitanteSelecionado(null);

    if (valor.length >= 2) {

      await buscar(valor);
      setListaVisivel(true);

    } else {

      setListaVisivel(false);

    }
  };

  /*
  POSIÇÃO
  */
  useLayoutEffect(() => {

    if (!listaVisivel || !inputRef.current) return;

    const rect = inputRef.current.getBoundingClientRect();

    setOverlayStyle({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width
    });

  }, [listaVisivel]);

  /*
  FECHAR AO CLICAR FORA
  */
  useEffect(() => {

    const handleClickOutside = (e) => {

      if (
        inputRef.current &&
        !inputRef.current.contains(e.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setListaVisivel(false);
      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, []);

  return (
    <div className="toten-screen">

      <div className="page page-center">

        <div className="page-icon">
          <FaUserCircle />
        </div>

        <h1>Convidado</h1>

        <p className="instruction">
          Digite e selecione seu nome.
        </p>

        <div className="select-box-container autocomplete">

          <input
            ref={inputRef}
            type="text"
            className="select-box"
            placeholder="Digite seu nome..."
            autoComplete="off"
            value={termo}
            onChange={handleChange}
          />

          {listaVisivel &&
            createPortal(

              <ul
                ref={dropdownRef}
                className="lista-opcoes overlay"
                style={{
                  position: "absolute",
                  top: overlayStyle.top,
                  left: overlayStyle.left,
                  width: overlayStyle.width,
                  zIndex: 9999
                }}
              >

                {visitantes.length > 0 ? (

                  visitantes.map((v) => (
                    <li
                      key={v.id}
                      onMouseDown={() => handleSelecionar(v)}
                    >
                      <div className="nome">{v.nome}</div>
                    </li>
                  ))

                ) : (

                  <li className="sem-resultado">
                    Nenhum visitante encontrado
                  </li>

                )}

              </ul>,

              document.getElementById("overlay-root")
            )
          }

        </div>

        <div className="buttons-group">

          <button className="btn" onClick={handleConfirmar}>
            Confirmar
          </button>

          <Link className="btn secondary" to="/nao-praticante">
            Voltar
          </Link>

        </div>

      </div>
    </div>
  );
};

export default MkSelection;