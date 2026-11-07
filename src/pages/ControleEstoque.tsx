import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";
import EstoqueCard from "../components/EstoqueCard";
import { obterResumoEstoque } from "../controllers/estoqueController";
import { styles as s } from "../styles/estoqueStyles";
export default function ControleEstoque() {
 const resumo = obterResumoEstoque();
 return <SafeAreaView edges={["left", "right"]} style={s.screen}><ScrollView contentContainerStyle={s.content}>
   <Header title="Controle de Estoque" subtitle="Acompanhe os itens disponíveis" icon="warehouse" />
   <Text style={s.notice}>INVENTÁRIO DEMONSTRATIVO</Text>
   <View style={s.summary}><View style={s.grow}><Text style={s.summaryValue}>{resumo.totalUnidades}</Text><Text style={s.muted}>Unidades no total</Text></View><View style={s.grow}><Text style={[s.summaryValue, s.lowText]}>{resumo.totalBaixos}</Text><Text style={s.muted}>Itens com estoque baixo</Text></View></View>
   <View style={[s.row, s.section]}><Text style={s.sectionTitle}>Seus produtos</Text><Text style={s.muted}>{resumo.itens.length} itens</Text></View>
   {resumo.itens.map(item => <EstoqueCard key={item.id} item={item} />)}
   <Text style={s.help}>Estoque baixo: quantidade igual ou inferior ao mínimo definido para cada produto.</Text>
 </ScrollView></SafeAreaView>;
}
