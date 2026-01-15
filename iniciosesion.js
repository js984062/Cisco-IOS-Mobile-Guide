// iniciosesion.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function InicioSesion() {
  const navigation = useNavigation();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {

    // Reemplaza la pantalla actual con las tabs
    navigation.replace('MainTabs');
  };
  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/ios.webp')} 
        style={styles.image}
      />
      <Text style={styles.title}>CISCO IOS</Text>




      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#000',
  },
  imageRow: {
  flexDirection: 'row',
  justifyContent: 'space-between', // Separa las imágenes
  marginVertical: 16,
},
imageHalf: {
  width: '48%', // Cada imagen ocupa casi la mitad (48% + 48% = 96%, dejando 4% de espacio)
  height: 150,
  resizeMode: 'cover',
  borderRadius: 12,
},
  title: {
    color: '#f5f5f5',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 25,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginVertical: 16,
    borderRadius: 12,
  },
  input: {
    height: 50,
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 12,
    backgroundColor: '#333f4bff',
  },
  button: {
    backgroundColor: '#5b5778ff',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
});
