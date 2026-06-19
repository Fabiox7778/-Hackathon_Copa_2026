import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';

export default function CardSelecao({ selecao, grupo, bandeira }) {
  const clicouCard = () => {
    Alert.alert("Aposta registrada!", "Você apostou no(a) " + selecao);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={clicouCard}>
      <Image source={{ uri: bandeira }} style={styles.img} />
      <Text style={styles.nome}>{selecao}</Text>
      <Text style={styles.grupo}>Grupo {grupo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 10,
    backgroundColor: '#f9f9f9',
    padding: 15,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  img: {
    width: 60,
    height: 40,
    marginBottom: 10,
    borderRadius: 5
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  grupo: {
    color: '#666',
    marginTop: 5
  }
});
