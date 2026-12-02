import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import EstoqueCard from "../../components/EstoqueCard";
import Header from "../../components/Header";
import { useEstoque } from "../../context/EstoqueContext";
import { limiteEstoqueBaixo, obterResumoEstoque } from "../../controllers/estoqueController";
import { layout } from "../../global/layout";
import { styles } from "./styles";

export default function ControleEstoque() {
  const { itens } = useEstoque();
  const resumo = obterResumoEstoque(itens);

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={layout.screen}>
      <FlatList
        contentContainerStyle={layout.content}
        data={itens}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <EstoqueCard item={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Cadastre um produto para começar a acompanhar o estoque.</Text>}
        ListHeaderComponent={
          <>
            <Header title="Controle de estoque" subtitle="Acompanhe o saldo atual dos produtos." icon="warehouse" />
            <View style={styles.summary}>
              <View style={styles.metric}>
                <Text style={styles.value}>{resumo.totalUnidades}</Text>
                <Text style={styles.muted}>Unidades no total</Text>
              </View>
              <View style={styles.metric}>
                <Text style={[styles.value, styles.warning]}>{resumo.totalBaixos}</Text>
                <Text style={styles.muted}>Itens com estoque baixo</Text>
              </View>
            </View>
            <View style={styles.section}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>Produtos</Text>
              <Text style={styles.muted}>{itens.length} {itens.length === 1 ? "item" : "itens"}</Text>
            </View>
          </>
        }
        ListFooterComponent={itens.length > 0 ? (
          <Text style={styles.muted}>Alerta de estoque baixo para saldos de até {limiteEstoqueBaixo} unidades.</Text>
        ) : null}
      />
    </SafeAreaView>
  );
}
