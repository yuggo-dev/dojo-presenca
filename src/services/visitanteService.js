import { supabase } from "../utils/supabase";

export const registrarVisitanteService = async (form) => {

  /*
  1. CRIAR USUÁRIO
  */
  const { data: usuario, error: erroUsuario } = await supabase
    .from("tb_usuarios")
    .insert([{
      nome: form.nome_completo,
      data_nascimento: form.data_nascimento,
      endereco: form.endereco,
      celular: form.celular
    }])
    .select()
    .single();

  if (erroUsuario) throw erroUsuario;

  /*
  2. CRIAR MK (primeira vez)
  */
  const { error: erroMk } = await supabase
    .from("tb_mk")
    .insert([{
      id_usuario: usuario.id,
      data_primeira_vez: new Date().toISOString().split("T")[0],
      nome_encaminhador: form.apresentante || null
    }]);

  if (erroMk) throw erroMk;

  /*
  3. REGISTRAR PRESENÇA
  */
  const { error: erroPresenca } = await supabase
    .from("tb_presencas")
    .insert([{
      id_usuario: usuario.id
    }]);

  if (erroPresenca) throw erroPresenca;

};