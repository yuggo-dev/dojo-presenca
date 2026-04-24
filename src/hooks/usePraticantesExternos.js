import { useEffect, useState } from "react";
import {
  listarExternos,
  confirmarExternoService
} from "../services/praticantesExternosService";

export const usePraticantesExternos = () => {

  const [usuariosExternos, setUsuariosExternos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const carregar = async () => {

      try {
        const data = await listarExternos();
        setUsuariosExternos(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }

    };

    carregar();

  }, []);

  const confirmarExterno = async (
    nome,
    nome_dojo,
    usuarioSelecionado
  ) => {

    await confirmarExternoService(
      nome,
      nome_dojo,
      usuarioSelecionado
    );

  };

  return {
    usuariosExternos,
    confirmarExterno,
    loading
  };

};