import { supabase } from "../utils/supabase";

export const listarDojos = async () => {

  const { data, error } = await supabase
    .from("tb_dim_dojo")
    .select("id,nome")
    .order("nome");

  if (error) {
    throw error;
  }

  return data;

};