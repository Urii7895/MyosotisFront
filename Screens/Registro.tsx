import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { loginUser } from "../api.js"; 
export default function Registro({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Completa todos los campos");
      return;
    }

    try {
      const data = await loginUser({ correo: email, password });

      console.log("RESPUESTA DEL LOGIN:", data);

      if (data.ok) {
        alert("Bienvenido mi loko 🔥");

  

        navigation.navigate("PantallaHome"); // ← tu pantalla principal
      } else {
        alert(data.msg || "Correo o contraseña incorrectos");
      }
    } catch (error) {
      alert("No se pudo conectar al servidor");
    }
  };

  return (
    <View style={styles.container}>

      {/* ICONO DE USUARIO */}
      <Ionicons name="person-circle-outline" size={120} color="#fff" />

      {/* INPUT EMAIL */}
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={22} color="#fff" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
      </View>

      {/* INPUT PASSWORD */}
      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={22} color="#fff" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Contraseña"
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

      {/* OLVIDASTE CONTRASEÑA */}
      <TouchableOpacity
        style={{ width: "100%", marginTop: 8 }}
        onPress={() => navigation.navigate("CodigoPassword")}
      >
        <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
      </TouchableOpacity>

      {/* BOTÓN LOGIN REAL */}
      <TouchableOpacity 
        style={styles.button}
        onPress={handleLogin}   
      >
        <Text style={styles.buttonText}>Iniciar sesión</Text>
      </TouchableOpacity>

      {/* BOTÓN IR A REGISTRAR */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#4aa3ff" }]}
        onPress={() => navigation.navigate("CrearCuenta")}
      >
        <Text style={styles.buttonText}>Crear cuenta</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f2940',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    paddingHorizontal: 10,
    width: '100%',
    marginTop: 15,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    height: 45,
  },
  forgotText: {
    color: "#4aa3ff",
    fontSize: 14,
    textAlign: "right",
    textDecorationLine: "underline",
  },
  button: {
    backgroundColor: '#1e90ff',
    paddingVertical: 10,
    borderRadius: 8,
    width: '70%',
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
