export interface ItemEstoque {
  id: string;
  nome: string;
  categoria: string;
  quantidade: number;
  estoqueMinimo: number;
}
export const motivosRetirada = ["Venda", "Avarias", "Uso Interno"] as const;
export type MotivoRetirada = typeof motivosRetirada[number];

export const itensEstoque: readonly ItemEstoque[] = [
  { id: "001", nome: "Mouse sem fio", categoria: "Periféricos", quantidade: 24, estoqueMinimo: 5 },
  { id: "002", nome: "Teclado USB", categoria: "Periféricos", quantidade: 4, estoqueMinimo: 5 },
  { id: "003", nome: "Monitor 24 polegadas", categoria: "Monitores", quantidade: 12, estoqueMinimo: 3 },
  { id: "004", nome: "Cabo HDMI", categoria: "Acessórios", quantidade: 3, estoqueMinimo: 5 },
];
