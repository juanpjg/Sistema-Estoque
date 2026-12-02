export interface ItemEstoque {
  id: number;
  nome: string;
  precoCentavos: number;
  quantidade: number;
}

export type NovoItemEstoque = Omit<ItemEstoque, "id">;
