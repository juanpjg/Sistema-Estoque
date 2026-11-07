import { useNovoProdutoController } from "../controllers/useNovoProdutoController";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import Header from "../components/Header";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

import { styles } from "../styles/cadastroStyles";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NovoProduto() {
  const { produto, setProduto, cadastrarProduto } = useNovoProdutoController();

  return (
    <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Header />

          <InputField
            label="Nome do Produto"
            placeholder="Digite o nome do produto"
            icon="tag"
            value={produto.nome}
            onChangeText={(texto) =>
              setProduto({
                ...produto,
                nome: texto,
              })
            }
          />

          <InputField
            label="Preço de Venda"
            placeholder="R$ 0,00"
            icon="cash"
            keyboardType="decimal-pad"
            value={produto.preco}
            onChangeText={(texto) =>
              setProduto({
                ...produto,
                preco: texto,
              })
            }
          />

          <InputField
            label="Quantidade de Entrada"
            placeholder="0"
            icon="package-variant"
            keyboardType="numeric"
            value={produto.quantidade}
            onChangeText={(texto) =>
              setProduto({
                ...produto,
                quantidade: texto,
              })
            }
          />

          <PrimaryButton
            title="CADASTRAR PRODUTO"
            onPress={cadastrarProduto}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}