const moedaBRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatarPreco(centavos: number) {
  return moedaBRL.format(centavos / 100);
}

export function lerPrecoEmCentavos(texto: string) {
  const valor = /^(\d+)(?:[,.](\d{1,2}))?$/.exec(texto.trim());
  if (!valor) return NaN;
  const [, reais, centavos = ""] = valor;
  return Number(reais + centavos.padEnd(2, "0"));
}

export function lerQuantidade(texto: string) {
  const valor = texto.trim();
  return /^\d+$/.test(valor) ? Number(valor) : NaN;
}

export function normalizarBusca(texto: string) {
  return texto.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
