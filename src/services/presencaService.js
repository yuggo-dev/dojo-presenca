import { supabase } from "../utils/supabase";

export const confirmarPresenca = async (idUsuario) => {

  const { data, error } = await supabase
    .from("tb_presencas")
    .insert([
      {
        id_usuario: idUsuario
      }
    ])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;

};