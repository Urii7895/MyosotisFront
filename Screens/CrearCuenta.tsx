import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { registerUser } from "../api.js"; // <-- importa tu api

export default function CrearCuenta({ navigation }: any) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verPassword, setVerPassword] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !correo || !password || !confirmPassword) {
      alert("Completa todos los campos");
      return;
    }

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const data = await registerUser({
        nombre,
        correo,
        password,
      });

      console.log(data);

      if (data.ok) {
        alert("Cuenta creada correctamente");
        navigation.navigate("Login");
      } else {
        alert(data.message || "cuenta guardada en la base de datos");
      }
    } catch (error) {
      alert("No se pudo conectar al servidor");
    }
  };

  return (
    <View style={styles.container}>
      <MaterialIcons name="person-add" size={100} color="white" />

      <TextInput
        placeholder="Nombre completo"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        placeholder="Correo electrónico"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={correo}
        onChangeText={setCorreo}
        autoCapitalize="none"
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#ccc"
          style={styles.passwordInput}
          secureTextEntry={!verPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setVerPassword(!verPassword)}>
          <MaterialIcons
            name={verPassword ? "visibility-off" : "visibility"}
            size={24}
            color="white"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Confirmar contraseña"
          placeholderTextColor="#ccc"
          style={styles.passwordInput}
          secureTextEntry={!verPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity onPress={() => setVerPassword(!verPassword)}>
          <MaterialIcons
            name={verPassword ? "visibility-off" : "visibility"}
            size={24}
            color="white"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Crear cuenta</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Registro")}
        style={styles.linkButton}
      >
        <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E2A47",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  input: {
    backgroundColor: "#173B63",
    width: "100%",
    padding: 12,
    borderRadius: 10,
    color: "white",
    marginBottom: 12,
  },
  passwordContainer: {
    backgroundColor: "#173B63",
    width: "100%",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  passwordInput: {
    color: "white",
    width: "90%",
  },
  button: {
    backgroundColor: "#1E88E5",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  linkButton: {
    marginTop: 10,
  },
  linkText: {
    color: "#90CAF9",
  },
});
