import { KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import MotivoSelect from "../components/MotivoSelect";
import { useSaidaController } from "../controllers/useSaidaController";
import { styles as s } from "../styles/estoqueStyles";
export default function SaidaProduto() {
  const c = useSaidaController();
  return <SafeAreaView edges={["left", "right"]} style={s.screen}><KeyboardAvoidingView style={s.grow} behavior={Platform.OS === "ios" ? "padding" : undefined}><ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
    <Header title="Saída de Produto" subtitle="Organize as retiradas do seu estoque" icon="tray-arrow-up" />
    <Text style={s.notice}>DADOS DEMONSTRATIVOS · SEM GRAVAÇÃO</Text>
    <InputField label="Nome do produto" placeholder="Digite o nome do produto" icon="tag" value={c.nome} onChangeText={c.setNome} />
    <InputField label="Quantidade de saída" placeholder="0" icon="package-variant" keyboardType="numeric" value={c.quantidade} onChangeText={c.setQuantidade} />
    <MotivoSelect value={c.motivo} onChange={c.setMotivo} />
    <PrimaryButton title="REGISTRAR SAÍDA" onPress={c.demonstrarSaida} />
    <Text style={s.help} accessibilityLiveRegion="polite">{c.mensagem || "Selecione o motivo para identificar a retirada. Os dados desta atividade são ilustrativos."}</Text>
  </ScrollView></KeyboardAvoidingView></SafeAreaView>;
}
