import { useEffect, useState } from "react";
import { buscarKumites } from "../services/buscarKumites";

export const useKumites = (termo) => {

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    if (!termo || termo.trim().length < 2) {
      setUsuarios([]);
      return;
    }

    const delayDebounce = setTimeout(async () => {

      setLoading(true);

      try {

        const data = await buscarKumites(termo);
        setUsuarios(data);

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    }, 300); // 🔥 debounce

    return () => clearTimeout(delayDebounce);

  }, [termo]);

  return { usuarios, loading };
};