import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, User, Save } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PersonalDataScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar style="dark" />

        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Configurações</Text>
            <Text style={styles.headerSubtitle}>Gerencie sua conta e preferências</Text>
          </View>
        </View>

        {/* Seção de Informações Pessoais - Contêiner com gradiente na borda */}
        <LinearGradient
          colors={['#A8C0FF', '#79d282']} // Cores do gradiente para a borda externa da caixa
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoBoxGradientOuter} // Novo estilo para o gradiente externo
        >
          <View style={styles.infoBox}>
            <View style={styles.infoTitleContainer}>
              <User size={24} color="#333" style={{ marginRight: 8 }} />
              <Text style={styles.infoTitle}>Informações Pessoais</Text>
            </View>
            <Text style={styles.infoSubtitle}>Atualize suas informações de perfil</Text>

            <Text style={styles.inputLabel}>Nome completo</Text>
            <LinearGradient
              colors={['#A8C0FF', '#79d282']} // Gradiente para a borda do input
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.inputGradientBorder} // Estilo para a borda gradiente do input
            >
              <TextInput style={styles.input} placeholderTextColor="#999" />
            </LinearGradient>

            <Text style={styles.inputLabel}>E-mail</Text>
            <LinearGradient
              colors={['#A8C0FF', '#79d282']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.inputGradientBorder}
            >
              <TextInput style={styles.input} keyboardType="email-address" placeholderTextColor="#999" />
            </LinearGradient>

            <Text style={styles.inputLabel}>CPF/RG</Text>
            <LinearGradient
              colors={['#A8C0FF', '#79d282']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.inputGradientBorder}
            >
              <TextInput style={styles.input} keyboardType="numeric" placeholderTextColor="#999" />
            </LinearGradient>

            <Text style={styles.inputLabel}>Número de celular</Text>
            <LinearGradient
              colors={['#A8C0FF', '#79d282']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.inputGradientBorder}
            >
              <TextInput style={styles.input} keyboardType="phone-pad" placeholderTextColor="#999" />
            </LinearGradient>
          </View>
        </LinearGradient>

        {/* Botão de Salvar Alterações */}
        <TouchableOpacity style={styles.saveButton}>
          <Save size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.saveButtonText}>Salvar Alterações</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 80, // Mantive o padding do topo para descer o conteúdo
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTextContainer: {
    marginLeft: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  infoBoxGradientOuter: { // Estilo para a borda gradiente da caixa externa
    borderRadius: 12,
    padding: 2, // Espessura da borda do gradiente externo
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff', // Fundo branco dentro da borda de gradiente externa
    borderRadius: 10,
    padding: 20,
  },
  infoTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  infoSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
    marginTop: 15,
    marginBottom: 5,
  },
  inputGradientBorder: { // Estilo para a borda gradiente dos inputs
    borderRadius: 8,
    padding: 1, // Espessura da borda do gradiente do input
    marginBottom: 10, // Margem entre os inputs
  },
  input: {
    backgroundColor: '#fff', // Fundo branco para o input dentro do gradiente
    borderRadius: 7, // Arredondamento menor que o do gradiente para criar a borda
    padding: 5,
    fontSize: 14,
    color: '#333',
    // Remover borderWidth e borderColor daqui, pois o gradiente faz o papel da borda
  },
  saveButton: {
    backgroundColor: '#333',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PersonalDataScreen;