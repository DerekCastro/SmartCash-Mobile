// src/screens/SubscriptionScreen.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const SubscriptionScreen = ({ navigation }) => {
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
            <Text style={styles.headerTitle}>Planos</Text>
            <Text style={styles.headerSubtitle}>Escolha o plano ideal para suas necessidades financeiras</Text>
          </View>
        </View>

        {/* Resumo do Plano Atual */}
        <LinearGradient
          colors={['#e6f0ff', '#f4f8ff']}
          style={styles.currentPlanBox}
        >
          <Text style={styles.currentPlanTitle}>Plano Atual: Freemium</Text>
          <Text style={styles.currentPlanSubtitle}>Você está usando a versão gratuita com funcionalidades básicas</Text>
        </LinearGradient>

        {/* Detalhes do Plano Freemium */}
        <LinearGradient
          colors={['#f0f8f0', '#f8fff8']}
          style={styles.planDetailsBox}
        >
          <Text style={styles.planBadge}>Plano Atual</Text>
          <Text style={styles.planName}>Freemium</Text>
          <Text style={styles.planPrice}>Gratuito</Text>
          <Text style={styles.planDescription}>Perfeito para começar</Text>
          
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Upload de até 3 extratos por mês</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Análise básica de gastos</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Dashboard simplificado</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>1 categoria personalizada</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.planButton}>
            <Text style={styles.planButtonText}>Plano Atual</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Detalhes do Plano Pro */}
        <LinearGradient
          colors={['#e6f0ff', '#f4f8ff']}
          style={styles.planDetailsBox}
        >
          <LinearGradient
            colors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            style={styles.proPlanBadge}
          >
            <Text style={styles.proPlanBadgeText}>Mais Popular</Text>
          </LinearGradient>
          <Text style={styles.planName}>Pro</Text>
          <Text style={styles.planPrice}>R$ 9,90/mês</Text>
          <Text style={styles.planDescription}>Para quem quer mais controle</Text>
          
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Upload ilimitado de extratos</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Análise avançada e relatórios</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Recomendações personalizadas</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Metas financeiras</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Suporte prioritário</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Exportação de relatórios</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.proPlanButton}>
            <LinearGradient
              colors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.proPlanButtonText}>Assinar Agora</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>

        {/* Detalhes do Plano Família */}
        <LinearGradient
          colors={['#e0f7f0', '#f0fff0']}
          style={styles.planDetailsBox}
        >
          <Text style={styles.planName}>Família</Text>
          <Text style={styles.planPrice}>R$ 19,90/mês</Text>
          <Text style={styles.planDescription}>Gerenciamento financeiro familiar</Text>
          
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Tudo do plano Pro</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Até 5 usuários</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Dashboard compartilhado</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Metas financeiras</Text>
            </View>
            <View style={styles.featureItem}>
              <Check size={18} color="#28a745" />
              <Text style={styles.featureText}>Controle parental</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.proPlanButton}>
            <LinearGradient
              colors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.proPlanButtonText}>Assinar Agora</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>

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
    paddingTop: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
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
  currentPlanBox: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#c6e0ff',
    alignItems: 'center',
  },
  currentPlanTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007bff',
  },
  currentPlanSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  planDetailsBox: {
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#d0e0d0',
    marginBottom: 20,
  },
  planBadge: {
    backgroundColor: '#a7e4a7',
    color: '#28a745',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  proPlanBadge: {
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
    overflow: 'hidden',
  },
  proPlanBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5,
  },
  planDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  featuresList: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
  },
  planButton: {
    backgroundColor: '#ccc',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  planButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  proPlanButton: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  proPlanButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  familyPlanButton: {
    backgroundColor: '#4a69bd',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  familyPlanButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SubscriptionScreen;