import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { FaUserCircle } from "react-icons/fa";

import { usePraticantesExternos } from "../hooks/usePraticantesExternos";

import "./css/PraticanteExterno.css";

const PraticanteExterno = () => {

  const { usuariosExternos, confirmarExterno } = usePraticantesExternos();

  const [termo, setTermo] = useState("");
  const [listaVisivel, setListaVisivel] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [dojoSelecionado, setDojoSelecionado] = useState("");

  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const [overlayStyle, setOverlayStyle] = useState({
    top: 0,
    left: 0,
    width: 0
  });

  const navigate = useNavigate();

  /*
  FILTRO
  */
  const usuariosFiltrados = usuariosExternos.filter((u) =>
    u.nome.toLowerCase().includes(termo.toLowerCase())
  );

  /*
  SELECIONAR
  */
  const handleSelecionar = (usuario) => {

    setTermo(usuario.nome);
    setUsuarioSelecionado(usuario);
    setDojoSelecionado(usuario.dojo || "");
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

    if (!usuarioSelecionado && !dojoSelecionado) {
      alert("Digite seu dojo.");
      return;
    }

    try {

      await confirmarExterno(
        termo,
        dojoSelecionado,
        usuarioSelecionado
      );

      navigate("/confirmado");

    } catch (err) {
      console.error(err);
      alert("Erro ao registrar presença");
    }

  };

  /*
  POSICIONAMENTO DROPDOWN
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

      <div className="ext-container">

        <div className="ext-icon">
          <FaUserCircle />
        </div>

        <h1>Praticante Externo</h1>

        <p className="instruction">
          Digite seu nome ou selecione se já existir.
        </p>

        {/* INPUT NOME */}

        <div className="ext-autocomplete-wrapper">

          <label>Nome</label>

          <input
            ref={inputRef}
            type="text"
            className="ext-input"
            placeholder="Digite seu nome..."
            autoComplete="off"
            value={termo}

            onChange={(e) => {

              const valor = e.target.value;

              setTermo(valor);
              setUsuarioSelecionado(null);
              setDojoSelecionado("");

              const resultados = usuariosExternos.filter((u) =>
                u.nome.toLowerCase().includes(valor.toLowerCase())
              );

              setListaVisivel(resultados.length > 0);

            }}

            onFocus={() => {
              if (usuariosFiltrados.length > 0) {
                setListaVisivel(true);
              }
            }}
          />

          {listaVisivel &&
            createPortal(

              <ul
                ref={dropdownRef}
                className="ext-dropdown"
                style={{
                  top: overlayStyle.top,
                  left: overlayStyle.left,
                  width: overlayStyle.width,
                  position: "absolute",
                  zIndex: 9999
                }}
              >

                {usuariosFiltrados.map((u) => (

                  <li
                    key={u.id}
                    onMouseDown={() => handleSelecionar(u)}
                  >
                    <div className="ext-nome">
                      {u.nome}
                    </div>

                    <div className="ext-dojo">
                      {u.dojo}
                    </div>
                  </li>

                ))}

              </ul>,

              document.getElementById("overlay-root")

            )
          }

        </div>

        {/* DOJO TEXTO - SOMENTE NOVO */}

        {!usuarioSelecionado && (

          <div className="ext-dojo-field">

            <label>Dojo</label>

            <input
              type="text"
              className="ext-input"
              placeholder="Digite seu dojo..."
              value={dojoSelecionado}
              onChange={(e) => setDojoSelecionado(e.target.value)}
            />

          </div>

        )}

        {/* BOTÕES */}

        <div className="ext-buttons">

          <button
            className="btn"
            onClick={handleConfirmar}
          >
            Confirmar
          </button>

          <Link
            className="btn secondary"
            to="/"
          >
            Voltar
          </Link>

        </div>

      </div>

    </div>
  );
};

export default PraticanteExterno;