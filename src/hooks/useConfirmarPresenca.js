import { useState } from "react";
import { confirmarPresenca } from "../services/presencaService";

export const useConfirmarPresenca = () => {

  const [loading, setLoading] = useState(false);

  const confirmar = async (idUsuario) => {

    setLoading(true);

    try {

      const data = await confirmarPresenca(idUsuario);
      return data;

    } catch (err) {

      console.error(err);
      throw err;

    } finally {

      setLoading(false);

    }

  };

  return {
    confirmar,
    loading
  };

};