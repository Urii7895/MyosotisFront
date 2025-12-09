import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { forgetPass } from "../api";

export default function OlvidePassword({ navigation }: any) {
  const [correo, setCorreo] = useState("");

const handleSend = async () => {
  if (!correo) return Alert.alert("Error", "Ingresa tu correo");

  const resp = await forgetPass(correo); // ❌ pasa solo el string
  if (resp.ok) {
    navigation.navigate("CorreoEnviado", { correo });
  } else {
    Alert.alert("Error", resp.msg);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Olvidaste tu contraseña?</Text>

      <Text style={styles.subtitle}>
        Ingresa tu correo electrónico para enviarte el enlace de recuperación.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor="#ccc"
        value={correo}
        onChangeText={setCorreo}
      />

      <TouchableOpacity style={styles.button} onPress={handleSend}>
        <Text style={styles.buttonText}>Enviar correo</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1,backgroundColor:"#0f2940",justifyContent:"center",padding:20 },
  title:{ color:"#fff",fontSize:26,fontWeight:"bold",textAlign:"center",marginBottom:10 },
  subtitle:{ color:"#cdd4da",textAlign:"center",marginBottom:30 },
  input:{ backgroundColor:"rgba(255,255,255,0.08)",color:"#fff",padding:12,borderRadius:8 },
  button:{
    backgroundColor:"#1e90ff",
    paddingVertical:12,
    borderRadius:8,
    marginTop:20,
    alignItems:"center",
  },
  buttonText:{ color:"#fff",fontSize:16,fontWeight:"bold" },
  backText:{ color:"#4aa3ff",textAlign:"center",marginTop:20,textDecorationLine:"underline" }
});
