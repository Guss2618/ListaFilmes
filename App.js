import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator, Image } from 'react-native';
import { useState, useEffect} from 'react';

export default function App() {
  const [carros, setCarros] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch('https://www.fabiooliveira.cloud/api_aula/filmes/',{
    method: 'GET',
    headers: {
      "Content-Type": "application/json",
      "Authorization": "a8ea3f9c1e47b2d89f0d41b7f3c2d0c6"
    },
  })
  .then((res) => res.json())
  .then((data) => {
    setCarros(data);
    setCarregando(false);
  });
}, []);

if (carregando) {
  return(
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#0000FF" />
      <Text>loading ...</Text>
    </View>
  );
}
  return (
    <ScrollView style={styles.container}>
      <Text style={{color: 'black', fontSize: 40, marginBottom: 20}}> 
      Lista de Veículos 
      </Text>
      <View style={styles.cxcartao}>
      {carros.map((item, index) =>(
        <View key={index} style={styles.cartao}>
          <Image
          source={{ uri: item.linkPoster}}
          style={{ width: '100%', height: 200, borderRadius: 10 }}
          resizeMode="contain"
          />
          <Text style={styles.titulo}>{item.titulo}</Text>
          <Text>Franquia: {item.franquia}</Text>
          <Text>Ano: {item.anoLancamento}</Text>
          <Text>Bilheteria: R${item.valorArrecadacao.toLocaleString('pt-br')}</Text>
          <Text>Orçamento: R$ {item.orcamento.toLocaleString('pt-br')}</Text>
          </View>
      ))}
      </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
  backgroundColor: '#a11e1e',
  padding: 20,
  },
  loadingContainer:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cxcartao:{
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap:20,
    paddingTop: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  cartao:{
    backgroundColor: '#ffff',
    padding: 10,
    marginBottom:10,
    borderRadius:10,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});
