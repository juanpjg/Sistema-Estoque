import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ItemEstoque } from "../models/Estoque";
import { estoqueBaixo } from "../controllers/estoqueController";
import { styles as s } from "../styles/estoqueStyles";
import { COLORS } from "../constants/colors";
export default function EstoqueCard({item}: {item: ItemEstoque}) {
  const baixo = estoqueBaixo(item);
  return <View style={s.card}>
    <View style={s.row}><View style={s.itemIcon}><MaterialCommunityIcons name="package-variant-closed" size={26} color={COLORS.primary} /></View><View style={s.grow}><Text style={s.itemTitle}>{item.nome}</Text><Text style={s.muted}>{item.categoria} · #{item.id}</Text></View></View>
    <View style={[s.row, s.cardBottom]}><View><Text style={s.quantity}>{item.quantidade} <Text style={s.unit}>unidades</Text></Text><Text style={s.muted}>Disponíveis em estoque</Text></View><View style={[s.badge, baixo && s.badgeLow]}><Text style={[s.badgeText, baixo && s.lowText]}>{baixo ? "Estoque Baixo" : "Em Estoque"}</Text></View></View>
  </View>;
}
