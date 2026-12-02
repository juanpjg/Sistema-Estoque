import type { ItemEstoque } from "../models/Estoque";

export const limiteEstoqueBaixo = 5;

export function estoqueBaixo(item: ItemEstoque) {
  return item.quantidade <= limiteEstoqueBaixo;
}

export function obterResumoEstoque(itens: readonly ItemEstoque[]) {
  return {
    totalUnidades: itens.reduce((total, item) => total + item.quantidade, 0),
    totalBaixos: itens.filter(estoqueBaixo).length,
  };
}
