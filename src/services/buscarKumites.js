import { supabase } from "../utils/supabase";

export const buscarKumites = async (termo) => {

  if (!termo || termo.trim().length < 2) return [];

  const { data, error } = await supabase
    .rpc("buscar_kumites", { nome_busca: termo });

  if (error) {
    console.error("Erro ao buscar kumites:", error);
    throw error;
  }

  return data || [];
};