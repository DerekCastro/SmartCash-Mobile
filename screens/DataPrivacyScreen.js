// src/screens/DataPrivacyScreen.js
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
import { ArrowLeft, X, Download, Trash2, Shield } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const DataPrivacyScreen = ({ navigation }) => {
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
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <X size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Seção de Dados e Privacidade */}
        <LinearGradient
          colors={['#A8C0FF', '#79d282']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoBoxGradient}
        >
          <View style={styles.infoBox}>
            <View style={styles.infoTitleContainer}>
              <Shield size={24} color="#333" style={{ marginRight: 8 }} />
              <Text style={styles.infoTitle}>Dados e Privacidade</Text>
            </View>
            <Text style={styles.infoSubtitle}>Gerencie seus dados pessoais</Text>
            
            <View style={styles.dataSection}>
              <Text style={styles.dataTitle}>Exportar Dados</Text>
              <Text style={styles.dataSubtitle}>Baixe uma cópia dos seus dados</Text>
              <TouchableOpacity style={styles.exportButton}>
                <Download size={20} color="#333" />
                <Text style={styles.exportButtonText}>Exportar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dataSection}>
              <Text style={styles.dataTitle}>Excluir Conta</Text>
              <Text style={styles.dataSubtitle}>Remover permanentemente sua conta</Text>
              <TouchableOpacity style={styles.deleteButton}>
                <Trash2 size={20} color="#dc3545" />
                <Text style={styles.deleteButtonText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  infoBoxGradient: {
    borderRadius: 12,
    padding: 2,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff',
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
  dataSection: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  dataTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  dataSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f1f1',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  exportButtonText: {
    color: '#333',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8d7da',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5c6cb',
    marginTop: 10,
  },
  deleteButtonText: {
    color: '#dc3545',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default DataPrivacyScreen;