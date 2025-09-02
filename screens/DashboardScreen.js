// src/screens/DashboardScreen.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  ArrowRight,
  BarChart3,
  Target,
  CreditCard,
  BookOpen,
  Settings,
} from 'lucide-react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';

const DashboardScreen = ({ navigation }) => {

  const GradientText = (props) => (
    <MaskedView
      maskElement={<Text style={[props.style, { backgroundColor: 'transparent' }]}>{props.text}</Text>}
    >
      <LinearGradient
        colors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      >
        <Text style={[props.style, { opacity: 0 }]}>{props.text}</Text>
      </LinearGradient>
    </MaskedView>
  );

  const DashboardButton = ({ title, icon, iconColor, gradientColors, onPress }) => (
    <LinearGradient
      colors={gradientColors}
      style={styles.gradientBorder}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
    >
      <TouchableOpacity
        style={styles.gridButtonInner}
        onPress={onPress}
      >
        <View style={styles.gridIconContainer}>
          {icon}
        </View>
        <Text style={styles.gridButtonText}>{title}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar style="dark" />

        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            {/* Certifique-se de ter o arquivo logo.png na pasta assets */}
            <Image
              source={require('../assets/icon.png')}
              style={styles.logo}
            />
            {/* O texto "SmartCash" agora usa um gradiente */}
            <GradientText text="SmartCash" style={styles.logoText} />
          </View>
          <TouchableOpacity style={styles.headerIcon}>
            <ArrowRight size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Seção de Despesas */}
        <View style={styles.expensesSection}>
          <Text style={styles.expensesLabel}>Despesas</Text>
          <TouchableOpacity style={styles.expensesButton}>
            <Text style={styles.expensesButtonText}>R$ ****</Text>
          </TouchableOpacity>
        </View>

        {/* Grid de Botões de Navegação */}
        <View style={styles.buttonGrid}>
          <DashboardButton
            title="Dashboard"
            icon={<BarChart3 size={32} color="#4a75ff" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('Dashboard')}
          />
          <DashboardButton
            title="Metas"
            icon={<Target size={32} color="#28a745" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('Goals')}
          />
          <DashboardButton
            title="Transações"
            icon={<CreditCard size={32} color="#4a75ff" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('Expenses')}
          />
          <DashboardButton
            title="Conexões Bancárias"
            icon={<MaterialCommunityIcons name="bank" size={32} color="#28a745" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('BankConnection')}
          />
          <DashboardButton
            title="Educação"
            icon={<BookOpen size={32} color="#4a75ff" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('Education')}
          />
          <DashboardButton
            title="Configurações"
            icon={<Settings size={32} color="#28a745" />}
            gradientColors={["#2B5FA9", "#2B55C7", "#3F98E1", "#529A62"]}
            onPress={() => navigation.navigate('Settings')}
          />
        </View>
      </ScrollView>

      {/* Seção do Usuário no Rodapé */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={24} color="#4a75ff" />
          <Text style={styles.profileText}>Billie Eilish</Text>
        </TouchableOpacity>
      </View>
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
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 30,
    height: 30,
    marginRight: 10,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  expensesSection: {
    width: '100%',
    marginBottom: 40,
  },
  expensesLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    textAlign: 'left',
  },
  expensesButton: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  expensesButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gradientBorder: {
    width: '48%',
    borderRadius: 12,
    padding: 1.5,
    marginBottom: 15,
  },
  gridButtonInner: {
    backgroundColor: '#fff',
    borderRadius: 10.5,
    padding: 18.5,
    alignItems: 'center',
  },
  gridIconContainer: {
    marginBottom: 10,
  },
  gridButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  footer: {
    width: '100%',
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'flex-start',
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
});

export default DashboardScreen;