import React from 'react';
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
import { Ionicons } from '@expo/vector-icons';

// Recebe os props 'onFinishSetup' e os parâmetros de navegação
const InitialSetupStep4Screen = ({ navigation, route, onFinishSetup }) => {
  // Acessa os parâmetros de navegação
  const { selectedObjectivesCount } = route.params || { selectedObjectivesCount: 0 };

  const handleFinishSetup = () => {
    // Chama a função para finalizar o onboarding
    onFinishSetup();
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
          <Text style={styles.progressText}>Configuração - Passo 4 de 4</Text>
          <View style={styles.progressBarBackground}>
            <View style={styles.progressBarFill} />
          </View>
        </View>

        {/* Seção de Título e Ícone */}
        <View style={styles.header}>
          <Ionicons name="checkmark-circle-outline" size={80} color="#28a745" />
          <Text style={styles.title}>Tudo Pronto!</Text>
          <Text style={styles.subtitle}>
            Seu SmartCash está configurado e pronto para usar
          </Text>
        </View>

        {/* Resumo da Configuração */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Resumo da sua configuração:</Text>
          <Text style={styles.summaryText}>
            • {selectedObjectivesCount} objetivo(s) selecionado(s)
          </Text>
        </View>

        {/* Próximos Passos */}
        <View style={styles.nextStepsContainer}>
          <Text style={styles.nextStepsTitle}>Próximos passos</Text>
          <Text style={styles.nextStepsText}>
            1. Faça upload do seu extrato bancário
          </Text>
          <Text style={styles.nextStepsText}>
            2. Explore suas análises financeiras
          </Text>
          <Text style={styles.nextStepsText}>
            3. Configure suas metas detalhadas
          </Text>
          <Text style={styles.nextStepsText}>
            4. Receba recomendações personalizadas
          </Text>
        </View>

        {/* Botões de Ação */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleFinishSetup}>
            <LinearGradient
              colors={['#1e64f0', '#28a745']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.nextButton}
            >
              <Text style={styles.nextButtonText}>Finalizar</Text>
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
    width: '100%', // Passo 4 de 4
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
  summaryContainer: {
    width: '100%',
    backgroundColor: '#f0f4f8',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 14,
    color: '#555',
  },
  nextStepsContainer: {
    width: '100%',
    backgroundColor: '#eaf4fe',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  nextStepsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  nextStepsText: {
    fontSize: 14,
    color: '#4a75ff',
    marginBottom: 5,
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

export default InitialSetupStep4Screen;