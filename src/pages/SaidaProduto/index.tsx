import { ScrollView, KeyboardAvoidingView, Platform, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Feedback from "../../components/Feedback";
import Header from "../../components/Header";
import InputField from "../../components/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import ProdutoSelect from "../../components/ProdutoSelect";
import { useSaidaController } from "../../controllers/useSaidaController";
import { layout } from "../../global/layout";
import { styles } from "./styles";

export default function SaidaProduto() {
  const saida = useSaidaController();

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={layout.screen}>
      <KeyboardAvoidingView style={layout.fill} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={layout.content} keyboardShouldPersistTaps="handled">
          <Header title="Saída de produtos" subtitle="Registre uma retirada do estoque." icon="tray-arrow-up" />
          <InputField
            label="Buscar produto"
            placeholder="Digite parte do nome"
            icon="magnify"
            value={saida.busca}
            onChangeText={saida.buscar}
          />
          <ProdutoSelect
            opcoes={saida.opcoes}
            selecionado={saida.selecionado}
            onChange={saida.selecionar}
            mensagemVazia={saida.itens.length ? "Nenhum produto encontrado." : "Cadastre um produto antes de registrar uma saída."}
          />
          {saida.selecionado && (
            <Text style={styles.balance}>Saldo disponível: {saida.selecionado.quantidade} un.</Text>
          )}
          <InputField
            label="Quantidade de saída"
            placeholder="Ex.: 2"
            icon="package-variant-minus"
            keyboardType="number-pad"
            value={saida.quantidade}
            onChangeText={saida.alterarQuantidade}
          />
          <PrimaryButton title="Registrar saída" icon="tray-arrow-up" onPress={saida.registrar} />
          {saida.mensagemBaixa && <Feedback {...saida.mensagemBaixa} />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
