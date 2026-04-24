import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";

export const useDojos = () => {

  const [dojos, setDojos] = useState([]);

  useEffect(() => {

    const carregar = async () => {

      const { data, error } = await supabase
        .from("tb_dim_dojo")
        .select("*")
        .order("nome");

      if (error) {
        console.error(error);
        return;
      }

      setDojos(data);
    };

    carregar();

  }, []);

  return { dojos };
};