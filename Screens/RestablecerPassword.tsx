import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { resetPassword } from "../api";
import { useURL } from "expo-linking";

export default function RestablecerPassword({ navigation, route }: any) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [token, setToken] = useState(route.params?.token || "");

  const url = useURL();

  // ✅ Captura token desde deep link si existe
  useEffect(() => {
    if (url) {
      const t = url.split("token=")[1];
      setToken(t);
    }
  }, [url]);

  const handleSave = async () => {
    if (!password || !confirm) {
      return Alert.alert("Campos incompletos", "Llena todos los campos.");
    }

    if (password !== confirm) {
      return Alert.alert("Error", "Las contraseñas no coinciden.");
    }

    if (!token) {
      return Alert.alert("Error", "No se encontró el token.");
    }

    const resp = await resetPassword(token, password);

    if (resp.ok) {
      Alert.alert("¡Listo!", "Tu contraseña ha sido actualizada.", [
        {
          text: "Ir al Login",
          onPress: () => navigation.navigate("Registro"),
        },
      ]);
    } else {
      Alert.alert("Error", resp.msg || "No se pudo actualizar la contraseña.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restablecer contraseña</Text>
      <Text style={styles.subtitle}>
        Introduce tu nueva contraseña para continuar.
      </Text>

      {/* PASSWORD */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={22}
          color="#fff"
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Nueva contraseña"
          placeholderTextColor="#ccc"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* CONFIRM PASSWORD */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={22}
          color="#fff"
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar contraseña"
          placeholderTextColor="#ccc"
          secureTextEntry={!showConfirm}
          value={confirm}
          onChangeText={setConfirm}
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
          <Ionicons
            name={showConfirm ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* BOTÓN GUARDAR */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>

      {/* BOTÓN CANCELAR */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2940",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    color: "#cdd4da",
    textAlign: "center",
    marginBottom: 30,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 8,
    paddingHorizontal: 10,
    width: "100%",
    marginTop: 15,
  },

  icon: {
    marginRight: 8,
  },

  input: {
    flex: 1,
    color: "#fff",
    height: 45,
  },

  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    borderRadius: 8,
    width: "70%",
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  cancelButton: {
    marginTop: 15,
  },

  cancelText: {
    color: "#4aa3ff",
    fontSize: 16,
    textDecorationLine: "underline",
  },
});
