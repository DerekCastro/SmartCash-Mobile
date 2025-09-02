// SettingsScreen.js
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
import { X, User, Bell, Shield, HelpCircle, LogOut, ArrowRight, DollarSign, Database } from 'lucide-react-native';

const SettingsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar style="dark" />

        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <X size={24} color="#000" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Configurações</Text>
            <Text style={styles.headerSubtitle}>Gerencie sua conta e preferências</Text>
          </View>
        </View>

        {/* Seção da Conta */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conta</Text>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('PersonalData')}
          >
            <View style={styles.menuItemContent}>
              <User size={24} color="#666" />
              <Text style={styles.menuItemText}>Informações Pessoais</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}
            onPress={() => navigation.navigate('Notifications')}
          >
            <View style={styles.menuItemContent}>
              <Bell size={24} color="#666" />
              <Text style={styles.menuItemText}>Notificações</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Security')}
          >
            <View style={styles.menuItemContent}>
              <Shield size={24} color="#666" />
              <Text style={styles.menuItemText}>Segurança e Privacidade</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Subscription')}
          >
            <View style={styles.menuItemContent}>
              <DollarSign size={24} color="#666" />
              <Text style={styles.menuItemText}>Planos de Serviço</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('DataPrivacy')} // Navega para a nova tela
          >
            <View style={styles.menuItemContent}>
              <Database size={24} color="#666" />
              <Text style={styles.menuItemText}>Dados</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Seção de Suporte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suporte</Text>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemContent}>
              <HelpCircle size={24} color="#666" />
              <Text style={styles.menuItemText}>Ajuda</Text>
            </View>
            <ArrowRight size={20} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Botão de Sair Centralizado */}
        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color="#dc3545" />
          <Text style={styles.logoutButtonText}>Sair</Text>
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
    paddingTop: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTextContainer: {
    flex: 1,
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8d7da',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5c6cb',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#dc3545',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default SettingsScreen;