import { supabase } from "../utils/supabase";

/*
LISTAR VISITANTES (tb_mk + usuario)
*/
export const listarVisitantes = async () => {

  const { data, error } = await supabase
    .from("tb_mk")
    .select(`
      id_usuario,
      nome_encaminhador,
      tb_usuarios (
        nome
      )
    `);

  if (error) throw error;

  return data.map(item => ({
    id: item.id_usuario,
    nome: item.tb_usuarios?.nome,
    encaminhador: item.nome_encaminhador
  }));

};

// services/mkService.js

export const buscarVisitantes = async (termo) => {

  if (!termo || termo.length < 2) return [];

  const { data, error } = await supabase.rpc("buscar_mk", {
    nome_busca: termo
  });

  if (error) throw error;

  return data;
};

/*
CONFIRMAR MK
*/
export const confirmarMkService = async (
  nome,
  visitanteSelecionado
) => {

  let idUsuario;

  /*
  CASO 1 — já existe
  */
  if (visitanteSelecionado) {

    idUsuario = visitanteSelecionado.id;

  } else {

    /*
    CASO 2 — criar usuário
    */
    const { data: novoUsuario, error: erroUsuario } = await supabase
      .from("tb_usuarios")
      .insert([{ nome }])
      .select()
      .single();

    if (erroUsuario) throw erroUsuario;

    idUsuario = novoUsuario.id;

    /*
    CRIAR REGISTRO MK
    */
    const { error: erroMk } = await supabase
      .from("tb_mk")
      .insert([{
        id_usuario: idUsuario,
        data_primeira_vez: new Date().toISOString().split("T")[0]
      }]);

    if (erroMk) throw erroMk;
  }

  /*
  REGISTRAR PRESENÇA
  */
  const { error: erroPresenca } = await supabase
    .from("tb_presencas")
    .insert([{ id_usuario: idUsuario }]);

  if (erroPresenca) throw erroPresenca;

};