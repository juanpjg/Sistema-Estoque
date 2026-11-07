import { useState } from "react";
import { Alert } from "react-native";
import { Produto } from "../models/Produto";

export function useNovoProdutoController() {
  const [produto, setProduto] = useState<Produto>({
    nome: "",
    preco: "",
    quantidade: "",
  });

  function cadastrarProduto() {
    if (!produto.nome || !produto.preco || !produto.quantidade) {
      Alert.alert(
        "Atenção",
        "Preencha todos os campos."
      );

      return;
    }

    Alert.alert(
      "Produto cadastrado",
      `Produto: ${produto.nome}\nPreço: R$ ${produto.preco}\nQuantidade: ${produto.quantidade}`
    );

    setProduto({
      nome: "",
      preco: "",
      quantidade: "",
    });
  }

  return { produto, setProduto, cadastrarProduto };
}
