import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, Pressable, Text, View } from "react-native";

import { COLORS } from "../../global/colors";
import type { ItemEstoque } from "../../models/Estoque";
import { styles } from "./styles";

interface ProdutoSelectProps {
  opcoes: readonly ItemEstoque[];
  selecionado: ItemEstoque | undefined;
  onChange: (id: number) => void;
  mensagemVazia: string;
}

export default function ProdutoSelect({ opcoes, selecionado, onChange, mensagemVazia }: ProdutoSelectProps) {
  const [aberto, setAberto] = useState(false);

  function escolher(id: number) {
    onChange(id);
    setAberto(false);
  }

  return (
    <View style={styles.group}>
      <Text style={styles.label}>Produto para retirada</Text>
      <Pressable
        accessibilityLabel={selecionado ? `Produto selecionado: ${selecionado.nome}` : "Selecionar produto"}
        accessibilityRole="button"
        accessibilityState={{ expanded: aberto }}
        onPress={() => setAberto((atual) => !atual)}
        style={styles.select}
      >
        <MaterialCommunityIcons aria-hidden name="package-variant" size={22} color={COLORS.primary} />
        <Text style={styles.title}>{selecionado?.nome ?? "Selecione um produto"}</Text>
        <MaterialCommunityIcons aria-hidden name={aberto ? "chevron-up" : "chevron-down"} size={22} color={COLORS.primary} />
      </Pressable>
      {aberto && (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
          style={styles.options}
        >
          {opcoes.length === 0 && <Text style={styles.empty}>{mensagemVazia}</Text>}
          {opcoes.map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected: selecionado?.id === item.id }}
              onPress={() => escolher(item.id)}
              style={styles.option}
            >
              <View style={styles.title}>
                <Text style={styles.name}>{item.nome}</Text>
                <Text style={styles.meta}>#{item.id} · {item.quantidade} un. disponíveis</Text>
              </View>
              {selecionado?.id === item.id && <MaterialCommunityIcons aria-hidden name="check" size={20} color={COLORS.primary} />}
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
