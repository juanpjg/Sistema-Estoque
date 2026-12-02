import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Feedback from "../../components/Feedback";
import Header from "../../components/Header";
import InputField from "../../components/InputField";
import PrimaryButton from "../../components/PrimaryButton";
import { useAuth } from "../../context/AuthContext";
import { layout } from "../../global/layout";
import type { StackParamList } from "../../routes/StackRoutes";
import { styles } from "./styles";

export default function Login() {
  const navigation = useNavigation<NativeStackNavigationProp<StackParamList, "Login">>();
  const { entrar } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function fazerLogin() {
    if (carregando) return;
    if (!email.trim() || !senha.trim()) {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    setErro("");
    setCarregando(true);
    const valido = await entrar(email, senha);
    if (valido) {
      navigation.replace("BottomRoutes");
      return;
    }
    setCarregando(false);
    setErro("E-mail ou senha inválidos.");
  }

  return (
    <SafeAreaView style={layout.screen}>
      <KeyboardAvoidingView style={layout.fill} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.panel}>
            <Header title="EstoqueTela" subtitle="Acesse seu painel de gestão de estoque." icon="warehouse" />
            <InputField
              label="E-mail"
              icon="email-outline"
              placeholder="voce@exemplo.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              keyboardType="email-address"
              editable={!carregando}
            />
            <InputField
              label="Senha"
              icon="lock-outline"
              placeholder="Digite sua senha"
              value={senha}
              onChangeText={setSenha}
              autoCapitalize="none"
              autoComplete="current-password"
              secureTextEntry
              editable={!carregando}
              returnKeyType="go"
              onSubmitEditing={fazerLogin}
            />
            <PrimaryButton
              title={carregando ? "Entrando…" : "Entrar"}
              icon="login"
              loading={carregando}
              onPress={fazerLogin}
            />
            {erro ? <Feedback tipo="erro" texto={erro} /> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
