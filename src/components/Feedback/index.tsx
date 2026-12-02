import { Text } from "react-native";
import { styles } from "./styles";

interface FeedbackProps {
  tipo: "sucesso" | "erro";
  texto: string;
}

export default function Feedback({ tipo, texto }: FeedbackProps) {
  return (
    <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.base, styles[tipo]]}>
      {texto}
    </Text>
  );
}
