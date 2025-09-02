import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { EvilIcons } from '@expo/vector-icons';

// Não recebe mais o prop 'onFinishSetup'
const InitialSetupStep2Screen = ({ navigation }) => {
  const [savingsGoal, setSavingsGoal] = useState('');
  const [emergencyFund, setEmergencyFund] = useState('');

  const handleNextStep = () => {
    console.log('Dados das metas:', { savingsGoal, emergencyFund });

    // Navega para a próxima tela de configuração (Passo 3)
    navigation.navigate('InitialSetupStep3');
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        {/* Barra de progresso */}
        <View style={styles.progressBarContainer}>
          <Text style={styles.progressText}>Configuração - Passo 2 de 4</Text>
          <View style={styles.progressBarBackground}>
            <View style={styles.progressBarFill} />
          </View>
        </View>

        {/* Seção de Título */}
        <View style={styles.header}>
          <Feather name="target" size={60} color="#28a745" />
          <Text style={styles.title}>Suas Metas</Text>
          <Text style={styles.subtitle}>
            Defina seus objetivos financeiros principais
          </Text>
        </View>

        {/* Campos de Input */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Quanto quer economizar por mês? (R$)</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="500"
              keyboardType="numeric"
              value={savingsGoal}
              onChangeText={setSavingsGoal}
            />
            <EvilIcons name="chevron-down" size={24} color="#555" style={styles.dropdownIcon} />
          </View>
          
          <Text style={styles.label}>Meta para reserva de emergência (R$)</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="1500"
              keyboardType="numeric"
              value={emergencyFund}
              onChangeText={setEmergencyFund}
            />
            <EvilIcons name="chevron-down" size={24} color="#555" style={styles.dropdownIcon} />
          </View>
          <Text style={styles.inputHint}>Recomendamos 6x seus gastos mensais</Text>
        </View>

        {/* Botões de Ação */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleNextStep}>
            <LinearGradient
              colors={['#1e64f0', '#28a745']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.nextButton}
            >
              <Text style={styles.nextButtonText}>Próximo →</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollViewContainer: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
  },
  progressBarContainer: {
    width: '100%',
    marginBottom: 20,
  },
  progressText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    width: '100%',
  },
  progressBarFill: {
    height: 8,
    backgroundColor: '#28a745',
    borderRadius: 4,
    width: '50%',
  },
  header: {
    alignItems: 'center',
    marginVertical: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    maxWidth: '80%',
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
    marginTop: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  dropdownIcon: {
    marginRight: 0,
  },
  inputHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 40,
  },
  backButton: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  nextButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default InitialSetupStep2Screen;