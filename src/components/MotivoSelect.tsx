import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { motivosRetirada, MotivoRetirada } from "../models/Estoque";
import { styles as s } from "../styles/estoqueStyles";
import { COLORS } from "../constants/colors";

export default function MotivoSelect({value, onChange}: {value: MotivoRetirada; onChange: (value: MotivoRetirada) => void}) {
  const [aberto, setAberto] = useState(false);
  return <View style={s.selectGroup}>
    <Text style={s.label}>Motivo da retirada</Text>
    <Pressable accessibilityRole="button" accessibilityLabel={`Motivo da retirada: ${value}`} accessibilityState={{expanded: aberto}} onPress={() => setAberto(!aberto)} style={s.select}>
      <MaterialCommunityIcons name="clipboard-text-outline" size={25} color={COLORS.primary} />
      <Text style={s.selectText}>{value}</Text>
      <MaterialCommunityIcons name={aberto ? "chevron-up" : "chevron-down"} size={24} color={COLORS.primaryDark} />
    </Pressable>
    {aberto && <View style={s.options}>{motivosRetirada.map(m => <Pressable key={m} accessibilityRole="button" accessibilityState={{selected: m === value}} onPress={() => {onChange(m); setAberto(false);}} style={s.option}><Text style={s.selectText}>{m}</Text>{m === value && <MaterialCommunityIcons name="check" size={20} color={COLORS.primary} />}</Pressable>)}</View>}
  </View>;
}
