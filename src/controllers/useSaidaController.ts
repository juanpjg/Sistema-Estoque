import { useState } from "react";
import { MotivoRetirada } from "../models/Estoque";
export function useSaidaController() {
  const [nome, setNome] = useState("Mouse sem fio");
  const [quantidade, setQuantidade] = useState("2");
  const [motivo, setMotivo] = useState<MotivoRetirada>("Venda");
  const [mensagem, setMensagem] = useState("");
  function demonstrarSaida() { setMensagem("Demonstração: nenhuma alteração foi gravada no estoque."); }
  return { nome, setNome, quantidade, setQuantidade, motivo, setMotivo, mensagem, demonstrarSaida };
}
