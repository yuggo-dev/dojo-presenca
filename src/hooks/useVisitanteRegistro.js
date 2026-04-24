import { useState } from "react";
import { registrarVisitanteService } from "../services/visitanteService";

export const useVisitanteRegistro = () => {

  const [loading, setLoading] = useState(false);

  const registrar = async (form) => {

    try {

      setLoading(true);

      await registrarVisitanteService(form);

    } catch (err) {

      console.error(err);
      throw err;

    } finally {

      setLoading(false);

    }

  };

  return {
    registrar,
    loading
  };
};