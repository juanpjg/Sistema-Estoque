import { createContext, useContext, useState, type PropsWithChildren } from "react";

import type { ItemEstoque, NovoItemEstoque } from "../models/Estoque";

interface MensagemBaixa {
  tipo: "sucesso" | "erro";
  texto: string;
}

interface EstadoEstoque {
  itens: ItemEstoque[];
  mensagemBaixa: MensagemBaixa | null;
}

interface EstoqueContextValue extends EstadoEstoque {
  cadastrar: (produto: NovoItemEstoque) => void;
  registrarBaixa: (id: number, quantidade: number) => void;
  limparMensagemBaixa: () => void;
}

const EstoqueContext = createContext<EstoqueContextValue | null>(null);

export function EstoqueProvider({ children }: PropsWithChildren) {
  const [estoque, setEstoque] = useState<EstadoEstoque>({ itens: [], mensagemBaixa: null });

  function cadastrar(produto: NovoItemEstoque) {
    setEstoque((atual) => ({
      ...atual,
      itens: [...atual.itens, { ...produto, id: atual.itens.length + 1 }],
    }));
  }

  function registrarBaixa(id: number, quantidade: number) {
    setEstoque((atual) => {
      const item = atual.itens.find((produto) => produto.id === id);
      if (!item || !Number.isSafeInteger(quantidade) || quantidade < 1) {
        return {
          ...atual,
          mensagemBaixa: { tipo: "erro", texto: "Selecione um produto e informe uma quantidade inteira maior que zero." },
        };
      }

      if (quantidade > item.quantidade) {
        return {
          ...atual,
          mensagemBaixa: { tipo: "erro", texto: `Saldo insuficiente. Disponível: ${item.quantidade} un.` },
        };
      }

      const saldo = item.quantidade - quantidade;
      return {
        itens: atual.itens.map((produto) => produto.id === id ? { ...produto, quantidade: saldo } : produto),
        mensagemBaixa: {
          tipo: "sucesso",
          texto: `Saída registrada: ${quantidade} un. de ${item.nome}. Saldo atual: ${saldo} un.`,
        },
      };
    });
  }

  function limparMensagemBaixa() {
    setEstoque((atual) => atual.mensagemBaixa ? { ...atual, mensagemBaixa: null } : atual);
  }

  return (
    <EstoqueContext.Provider value={{ ...estoque, cadastrar, registrarBaixa, limparMensagemBaixa }}>
      {children}
    </EstoqueContext.Provider>
  );
}

export function useEstoque() {
  const contexto = useContext(EstoqueContext);
  if (!contexto) throw new Error("useEstoque precisa de EstoqueProvider.");
  return contexto;
}
