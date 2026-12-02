import { KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Feedback from "../../components/Feedback";
import Header from "../../components/Header";
import InputField from "../../components/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import { useNovoProdutoController } from "../../controllers/useNovoProdutoController";
import { layout } from "../../global/layout";
import { styles } from "./styles";

export default function NovoProduto() {
  const { produto, alterarCampo, cadastrarProduto, feedback } = useNovoProdutoController();

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={layout.screen}>
      <KeyboardAvoidingView style={layout.fill} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={layout.content} keyboardShouldPersistTaps="handled">
          <Header title="Novo produto" subtitle="Adicione um item ao seu estoque." icon="package-variant-plus" />
          <InputField
            label="Nome do produto"
            placeholder="Ex.: Mouse sem fio"
            icon="tag-outline"
            value={produto.nome}
            onChangeText={(texto) => alterarCampo("nome", texto)}
            maxLength={100}
          />
          <InputField
            label="Preço de venda (R$)"
            placeholder="Ex.: 79,90"
            icon="cash"
            keyboardType="decimal-pad"
            value={produto.preco}
            onChangeText={(texto) => alterarCampo("preco", texto)}
          />
          <InputField
            label="Quantidade inicial"
            placeholder="Ex.: 12"
            icon="package-variant"
            keyboardType="number-pad"
            value={produto.quantidade}
            onChangeText={(texto) => alterarCampo("quantidade", texto)}
          />
          <Text style={styles.hint}>Use 0 para cadastrar um produto sem saldo inicial.</Text>
          <PrimaryButton title="Cadastrar produto" icon="content-save-outline" onPress={cadastrarProduto} />
          {feedback && <Feedback {...feedback} />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
