import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../pages/Login";
import BottomRoutes from "./BottomRoutes";

export type StackParamList = {
  Login: undefined;
  BottomRoutes: undefined;
};

const Stack = createNativeStackNavigator<StackParamList>();

export default function StackRoutes() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="BottomRoutes" component={BottomRoutes} />
    </Stack.Navigator>
  );
}
