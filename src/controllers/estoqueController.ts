import { ItemEstoque, itensEstoque } from "../models/Estoque";
export function estoqueBaixo(item: ItemEstoque) { return item.quantidade <= item.estoqueMinimo; }
export function obterResumoEstoque() {
  return { itens: itensEstoque, totalUnidades: itensEstoque.reduce((s, p) => s + p.quantidade, 0), totalBaixos: itensEstoque.filter(estoqueBaixo).length };
}
