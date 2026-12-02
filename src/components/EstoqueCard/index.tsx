import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { estoqueBaixo } from "../../controllers/estoqueController";
import { COLORS } from "../../global/colors";
import { formatarPreco } from "../../global/formatos";
import type { ItemEstoque } from "../../models/Estoque";
import { styles } from "./styles";

export default function EstoqueCard({ item }: { item: ItemEstoque }) {
  const baixo = estoqueBaixo(item);
  const status = item.quantidade === 0 ? "Sem estoque" : baixo ? "Estoque baixo" : "Em estoque";

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <MaterialCommunityIcons aria-hidden name="package-variant-closed" size={23} color={COLORS.primary} />
        </View>
        <View style={styles.details}>
          <Text style={styles.title}>{item.nome}</Text>
          <Text style={styles.muted}>{formatarPreco(item.precoCentavos)} por unidade</Text>
        </View>
      </View>
      <View style={[styles.row, styles.footer]}>
        <Text style={styles.quantity}>
          {item.quantidade} <Text style={styles.muted}>un. disponíveis</Text>
        </Text>
        <Text style={[styles.badge, baixo && styles.warning]}>{status}</Text>
      </View>
    </View>
  );
}
