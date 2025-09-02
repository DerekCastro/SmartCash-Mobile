// src/screens/NotificationScreen.js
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
import { ArrowLeft, Bell } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const NotificationScreen = ({ navigation }) => {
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

        {/* Seção de Notificações */}
        <LinearGradient
          colors={['#A8C0FF', '#79d282']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.infoBoxGradient}
        >
          <View style={styles.infoBox}>
            <View style={styles.infoTitleContainer}>
              <Bell size={24} color="#333" style={{ marginRight: 8 }} />
              <Text style={styles.infoTitle}>Notificações</Text>
            </View>
            <Text style={styles.infoSubtitle}>Configure suas preferências de notificação</Text>

            <View style={styles.notificationItem}>
              <View>
                <Text style={styles.notificationTitle}>Notificação por Email</Text>
                <Text style={styles.notificationSubtitle}>Receba atualizações por email</Text>
              </View>
              <TouchableOpacity style={styles.activeButton}>
                <Text style={styles.activeButtonText}>Ativo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.notificationItem}>
              <View>
                <Text style={styles.notificationTitle}>Notificações Push</Text>
                <Text style={styles.notificationSubtitle}>Notificações no navegador</Text>
              </View>
              <TouchableOpacity style={styles.inactiveButton}>
                <Text style={styles.inactiveButtonText}>Inativo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.notificationItem}>
              <View>
                <Text style={styles.notificationTitle}>Alertas de Gastos</Text>
                <Text style={styles.notificationSubtitle}>Avisos sobre gastos excessivos</Text>
              </View>
              <TouchableOpacity style={styles.activeButton}>
                <Text style={styles.activeButtonText}>Ativo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.notificationItem}>
              <View>
                <Text style={styles.notificationTitle}>Progresso de Metas</Text>
                <Text style={styles.notificationSubtitle}>Atualizações sobre suas metas</Text>
              </View>
              <TouchableOpacity style={styles.activeButton}>
                <Text style={styles.activeButtonText}>Ativo</Text>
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
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  notificationTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  notificationSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  activeButton: {
    backgroundColor: '#333',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  activeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  inactiveButton: {
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  inactiveButtonText: {
    color: '#999',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default NotificationScreen;