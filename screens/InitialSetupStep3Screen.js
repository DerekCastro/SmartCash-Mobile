// src/screens/InitialSetupStep3Screen.js
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { CheckBox } from 'react-native-elements';

const objectivesList = [
  'Criar reserva de emergência',
  'Comprar casa própria',
  'Viajar para o exterior',
  'Investir em educação',
  'Aposentadoria',
  'Comprar um carro',
  'Investir na carreira',
];

const InitialSetupStep3Screen = ({ navigation }) => { // Remova 'onFinishSetup' dos props
  const [selectedObjectives, setSelectedObjectives] = useState([]);

  const handleCheckboxPress = (objective) => {
    if (selectedObjectives.includes(objective)) {
      setSelectedObjectives(selectedObjectives.filter(item => item !== objective));
    } else {
      setSelectedObjectives([...selectedObjectives, objective]);
    }
  };

  const handleNextStep = () => {
    console.log('Objetivos selecionados:', selectedObjectives);

    // Navega para a próxima tela de configuração (Passo 4)
    navigation.navigate('InitialSetupStep4', {
      selectedObjectivesCount: selectedObjectives.length,
    });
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
          <Text style={styles.progressText}>Configuração - Passo 3 de 4</Text>
          <View style={styles.progressBarBackground}>
            <View style={styles.progressBarFill} />
          </View>
        </View>

        {/* Seção de Título */}
        <View style={styles.header}>
          <Feather name="dollar-sign" size={60} color="#6a3d9b" />
          <Text style={styles.title}>Objetivos Financeiros</Text>
          <Text style={styles.subtitle}>
            Selecione seus principais objetivos
          </Text>
        </View>

        {/* Lista de Objetivos */}
        <View style={styles.objectivesContainer}>
          {objectivesList.map((objective, index) => (
            <CheckBox
              key={index}
              title={objective}
              checked={selectedObjectives.includes(objective)}
              onPress={() => handleCheckboxPress(objective)}
              containerStyle={styles.checkboxContainer}
              textStyle={styles.checkboxText}
              checkedColor="#1e64f0"
            />
          ))}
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
    backgroundColor: '#6a3d9b',
    borderRadius: 4,
    width: '75%',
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
  objectivesContainer: {
    width: '100%',
    marginVertical: 10,
  },
  checkboxContainer: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 5,
    marginLeft: 0,
    marginRight: 0,
  },
  checkboxText: {
    fontWeight: 'normal',
    color: '#333',
    fontSize: 16,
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

export default InitialSetupStep3Screen;