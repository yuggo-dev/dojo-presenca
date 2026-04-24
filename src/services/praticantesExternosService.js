import { supabase } from "../utils/supabase";

/*
LISTAR EXTERNOS
*/
export const listarExternos = async () => {

  const { data, error } = await supabase
    .from("tb_kumite_outros")
    .select(`
      id_usuario,
      nome,
      nome_dojo
    `);

  if (error) throw error;

  return data.map(u => ({
    id: u.id_usuario,
    nome: u.nome,
    dojo: u.nome_dojo
  }));

};

/*
CRIAR USUÁRIO BASE
*/
const criarUsuario = async (nome) => {

  const { data, error } = await supabase
    .from("tb_usuarios")
    .insert({ nome })
    .select()
    .single();

  if (error) throw error;

  return data.id;

};

/*
CRIAR KUMITE OUTROS
*/
const criarKumiteOutros = async (id_usuario, nome, nome_dojo) => {

  const { error } = await supabase
    .from("tb_kumite_outros")
    .insert({
      id_usuario,
      nome,
      nome_dojo
    });

  if (error) throw error;

};

/*
REGISTRAR PRESENÇA
*/
const registrarPresenca = async (id_usuario) => {

  const { error } = await supabase
    .from("tb_presencas")
    .insert({
      id_usuario
    });

  if (error) throw error;

};

/*
FLUXO PRINCIPAL
*/
export const confirmarExternoService = async (
  nome,
  nome_dojo,
  usuarioSelecionado
) => {

  let id_usuario;

  if (usuarioSelecionado) {
    id_usuario = usuarioSelecionado.id;
  } else {

    id_usuario = await criarUsuario(nome);

    await criarKumiteOutros(
      id_usuario,
      nome,
      nome_dojo
    );
  }

  await registrarPresenca(id_usuario);

};