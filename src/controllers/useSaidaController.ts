import { useState } from "react";

import { useEstoque } from "../context/EstoqueContext";
import { lerQuantidade, normalizarBusca } from "../global/formatos";

export function useSaidaController() {
  const { itens, mensagemBaixa, registrarBaixa, limparMensagemBaixa } = useEstoque();
  const [busca, setBusca] = useState("");
  const [idSelecionado, setIdSelecionado] = useState<number | null>(null);
  const [quantidade, setQuantidade] = useState("");
  const filtro = normalizarBusca(busca);
  const opcoes = itens.filter((item) => normalizarBusca(item.nome).includes(filtro));
  const selecionado = opcoes.find((item) => item.id === idSelecionado);

  function buscar(texto: string) {
    setBusca(texto);
    setIdSelecionado(null);
    limparMensagemBaixa();
  }

  function selecionar(id: number) {
    setIdSelecionado(id);
    limparMensagemBaixa();
  }

  function alterarQuantidade(texto: string) {
    setQuantidade(texto);
    limparMensagemBaixa();
  }

  function registrar() {
    registrarBaixa(selecionado?.id ?? 0, lerQuantidade(quantidade));
  }

  return { itens, busca, buscar, opcoes, selecionado, selecionar, quantidade, alterarQuantidade, mensagemBaixa, registrar };
}
