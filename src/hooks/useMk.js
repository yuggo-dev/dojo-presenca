// hooks/useMk.js

import { useState } from "react";
import {
  buscarVisitantes,
  confirmarMkService
} from "../services/mkService";

export const useMk = () => {

  const [visitantes, setVisitantes] = useState([]);
  const [loading, setLoading] = useState(false);

  const buscar = async (termo) => {

    try {

      setLoading(true);

      const data = await buscarVisitantes(termo);
      setVisitantes(data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  };

  const confirmar = async (nome, visitanteSelecionado) => {
    await confirmarMkService(nome, visitanteSelecionado);
  };

  return {
    visitantes,
    loading,
    buscar,
    confirmar
  };
};