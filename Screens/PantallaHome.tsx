import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function PantallaHome() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>{"<"}</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>MyosotisApp</Text>
      <Text style={styles.subtitle}>Llaves 2</Text>

      {/* Vinculado */}
      <View style={styles.circleContainer}>
        <View style={styles.circle}>
          <Text style={styles.circleText}>Vinculado</Text>
        </View>
        <View style={styles.infoBall}> 
          <Text style={styles.infoText}>i</Text>
        </View>
      </View>

      {/* Timers */}
      <View style={styles.timersRow}>
        <View style={styles.timerBoxYellow}>
          <Text style={styles.timerLabel}>En Exterior</Text>
          <Text style={styles.timerTime}>00:01:33</Text>
          <Text style={styles.timerMode}>Modo Vigilante</Text>
        </View>

        <View style={styles.timerBoxWhite}>
          <Text style={styles.timerLabel}>En Casa</Text>
          <Text style={styles.timerTime}>00:30:00</Text>
          <Text style={styles.timerMode}>Modo Seguro</Text>
        </View>
      </View>

      {/* Encontrar dispositivo */}
      <TouchableOpacity style={styles.findBox}>
        <Text style={styles.findText}>Encontrar dispositivo</Text>
        <Text style={styles.findSubtext}>(frio-caliente)</Text>
      </TouchableOpacity>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>🔊</Text>
          <Text style={styles.actionLabel}>Sonar dispositivo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>🔄</Text>
          <Text style={styles.actionLabel}>Cambiar dispositivo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>💡</Text>
          <Text style={styles.actionLabel}>Iluminar dispositivo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f2940', paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20 },
  back: { fontSize: 28 , color: '#FFF'},
  menu: { fontSize: 28, color : '#FFF'  },
  title: { textAlign: 'center', fontSize: 24, fontWeight: 'bold', marginTop: 20 , color: '#FFF'},
  subtitle: { textAlign: 'center', fontSize: 16, marginBottom: 20, color: '#FFF' },
  circleContainer: { alignItems: 'center', justifyContent: 'center', marginVertical: 20 },
  circle: { width: 200, height: 200, borderRadius: 200, borderWidth: 4, borderColor: '#00FF66', justifyContent: 'center', alignItems: 'center' },
  circleText: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  infoBall: { position: 'absolute', right: 80, top: 10, backgroundColor: '#ccc', width: 30, height: 30, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  infoText: { fontSize: 18 },
  timersRow: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 10 },
  timerBoxYellow: { backgroundColor: '#FFD700', padding: 10, borderRadius: 10, width: 140, alignItems: 'center' },
  timerBoxWhite: { backgroundColor: '#FFF', padding: 10, borderRadius: 10, width: 140, alignItems: 'center' },
  timerLabel: { fontSize: 12 },
  timerTime: { fontSize: 16, fontWeight: 'bold' },
  timerMode: { fontSize: 12, marginTop: 4 },
  findBox: { marginTop: 20, backgroundColor: '#FFF', padding: 20, alignItems: 'center', borderRadius: 10, marginHorizontal: 40 },
  findText: { fontSize: 16, fontWeight: 'bold' },
  findSubtext: { fontSize: 12, color: '#f8f8f8ff' },
  actionsContainer: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#E8F4FF', padding: 20, borderRadius: 12, marginTop: 30, marginHorizontal: 20 },
  actionBtn: { alignItems: 'center', width: 90 },
  actionIcon: { fontSize: 28 },
  actionLabel: { textAlign: 'center', marginTop: 4, fontSize: 12 },
});
