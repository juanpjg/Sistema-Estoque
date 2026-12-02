import { useState } from "react";

import { useEstoque } from "../context/EstoqueContext";
import { lerPrecoEmCentavos, lerQuantidade } from "../global/formatos";
import type { Produto } from "../models/Produto";

const formularioVazio: Produto = { nome: "", preco: "", quantidade: "" };

export function useNovoProdutoController() {
  const { cadastrar } = useEstoque();
  const [produto, setProduto] = useState(formularioVazio);
  const [feedback, setFeedback] = useState<{ tipo: "sucesso" | "erro"; texto: string } | null>(null);

  function alterarCampo(campo: keyof Produto, valor: string) {
    setProduto((atual) => ({ ...atual, [campo]: valor }));
    setFeedback(null);
  }

  function cadastrarProduto() {
    const nome = produto.nome.trim();
    const precoCentavos = lerPrecoEmCentavos(produto.preco);
    const quantidade = lerQuantidade(produto.quantidade);

    if (!nome) {
      setFeedback({ tipo: "erro", texto: "Informe o nome do produto." });
      return;
    }
    if (!Number.isSafeInteger(precoCentavos) || precoCentavos <= 0) {
      setFeedback({ tipo: "erro", texto: "Informe um preço maior que zero, com até duas casas decimais." });
      return;
    }
    if (!Number.isSafeInteger(quantidade)) {
      setFeedback({ tipo: "erro", texto: "Informe uma quantidade inteira igual ou maior que zero." });
      return;
    }

    cadastrar({ nome, precoCentavos, quantidade });
    setProduto(formularioVazio);
    setFeedback({ tipo: "sucesso", texto: `${nome} cadastrado com ${quantidade} un. em estoque.` });
  }

  return { produto, alterarCampo, cadastrarProduto, feedback };
}
