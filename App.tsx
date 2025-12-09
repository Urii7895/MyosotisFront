import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Linking from "expo-linking";

import Registro from "./Screens/Registro";
import CrearCuenta from "./Screens/CrearCuenta";
import CodigoPassword from "./Screens/CodigoPassword";
import RestablecerPassword from "./Screens/RestablecerPassword";
import PantallaHome from "./Screens/PantallaHome";

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ["myosotis://"],
  config: {
    screens: {
      RestablecerPassword: "reset-password",
    },
  },
};

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Registro" component={Registro} />
        <Stack.Screen name="CrearCuenta" component={CrearCuenta} />
        <Stack.Screen name="CodigoPassword" component={CodigoPassword} />
        <Stack.Screen name="RestablecerPassword" component={RestablecerPassword} />
        <Stack.Screen name="PantallaHome" component={PantallaHome} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
