import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { FaUserCircle } from "react-icons/fa";

import { useKumites } from "../hooks/useKumites";
import { useConfirmarPresenca } from "../hooks/useConfirmarPresenca";

import "./css/PraticanteCampoGrande.css";

const PraticanteCampoGrande = () => {

  const [termo, setTermo] = useState("");
  const [listaVisivel, setListaVisivel] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  const { usuarios, loading } = useKumites(termo);
  const { confirmar } = useConfirmarPresenca();

  const inputRef = useRef(null);
  const dropdownRef = useRef(null); // 👈 NOVO

  const [overlayStyle, setOverlayStyle] = useState({
    top: 0,
    left: 0,
    width: 0
  });

  const navigate = useNavigate();

  const handleSelecionar = (usuario) => {
    setTermo(usuario.nome);
    setUsuarioSelecionado(usuario);
    setListaVisivel(false);
  };

  const handleConfirmar = async (e) => {

    e.preventDefault();

    if (!usuarioSelecionado) {
      alert("Selecione um nome da lista.");
      return;
    }

    try {
      await confirmar(usuarioSelecionado.id);
      navigate("/confirmado");
    } catch (err) {
      alert("Erro ao confirmar presença");
    }

  };

  /*
  POSIÇÃO DO DROPDOWN
  */
  useLayoutEffect(() => {

    if (listaVisivel && inputRef.current) {

      const rect = inputRef.current.getBoundingClientRect();

      setOverlayStyle({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });

    }

  }, [listaVisivel, termo]);

  /*
  FECHAR AO CLICAR FORA 🔥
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

        <h1>Praticante de Campo Grande</h1>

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
            onChange={(e) => {
              setTermo(e.target.value);
              setListaVisivel(true);
              setUsuarioSelecionado(null);
            }}
          />

          {listaVisivel && termo &&
            createPortal(

              <ul
                ref={dropdownRef} // 👈 IMPORTANTE
                className="lista-opcoes overlay"
                style={overlayStyle}
              >

                {loading ? (
                  <li className="sem-resultado">Buscando...</li>

                ) : usuarios.length > 0 ? (

                  usuarios.map((u) => (
                    <li
                      key={u.id}
                      onMouseDown={() => handleSelecionar(u)} // 👈 MELHOR QUE onClick
                    >
                      <div className="nome">{u.nome}</div>
                      <div className="regional">{u.regional}</div>
                    </li>
                  ))

                ) : (

                  <li className="sem-resultado">
                    Nenhum usuário encontrado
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

          <Link className="btn secondary" to="/">
            Voltar
          </Link>

        </div>

      </div>

    </div>
  );

};

export default PraticanteCampoGrande;