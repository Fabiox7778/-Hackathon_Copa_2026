import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

import CardSelecao from '../components/CardSelecao';

export default function DashboardScreen() {
  const [selecoes, setSelecoes] = useState([]);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/seu-usuario/repo/main/db.json')
      .then(res => res.json())
      .then(dados => {
        setSelecoes(dados);
      })
      .catch(erro => {
        setSelecoes([
          { id: '1', grupo: 'G', selecao: 'Brasil', bandeira: 'https://flagcdn.com/w320/br.png' },
          { id: '2', grupo: 'G', selecao: 'Sérvia', bandeira: 'https://flagcdn.com/w320/rs.png' },
          { id: '3', grupo: 'C', selecao: 'Argentina', bandeira: 'https://flagcdn.com/w320/ar.png' },
          { id: '4', grupo: 'D', selecao: 'França', bandeira: 'https://flagcdn.com/w320/fr.png' },
          { id: '5', grupo: 'E', selecao: 'Japão', bandeira: 'https://flagcdn.com/w320/jp.png' },
          { id: '6', grupo: 'F', selecao: 'Croácia', bandeira: 'https://flagcdn.com/w320/hr.png' }
        ]);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Dashboard Copa 2026</Text>
      
      <FlatList
        data={selecoes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <CardSelecao 
            selecao={item.selecao} 
            grupo={item.grupo} 
            bandeira={item.bandeira} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  }
});
