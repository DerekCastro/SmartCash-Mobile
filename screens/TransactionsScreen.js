// src/screens/TransactionsScreen.js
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
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const TransactionsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* O contêiner agora é uma ScrollView com um padding no topo */}
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar style="dark" />

        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Transações</Text>
            <Text style={styles.headerSubtitle}>Acompanhe todas as suas movimentações financeiras</Text>
          </View>
        </View>

        {/* Resumo Financeiro */}
        <View style={styles.summaryContainer}>
          {/* Receitas */}
          <View style={[styles.summaryBox, styles.incomeBox]}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryLabel}>Receitas</Text>
              <TrendingUp size={20} color="#28a745" />
            </View>
            <Text style={styles.incomeValue}>R$ 8.500,00</Text>
          </View>

          {/* Despesas */}
          <View style={[styles.summaryBox, styles.expenseBox]}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryLabel}>Despesas</Text>
              <TrendingDown size={20} color="#dc3545" />
            </View>
            <Text style={styles.expenseValue}>R$ 250,60</Text>
          </View>
        </View>
        
        {/* Saldo */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Saldo</Text>
          <Text style={styles.balanceValue}>R$ 8.249,40</Text>
        </View>

        {/* Filtros */}
        <View style={styles.filtersContainer}>
          <Text style={styles.filtersTitle}>Filtros</Text>
          <View style={styles.filterButtonsContainer}>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Buscar</Text>
              <Ionicons name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Categoria</Text>
              <Ionicons name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterButton}>
              <Text style={styles.filterButtonText}>Tipo</Text>
              <Ionicons name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Histórico de Transações */}
        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Histórico de Transações</Text>
          <Text style={styles.historySubtitle}>4 transação(ões) encontrada(s)</Text>
        </View>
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
    paddingTop: 80, // Aumente este valor para "empurrar" o conteúdo para baixo
    alignItems: 'center',
    flexGrow: 1, // Permite que a ScrollView se expanda
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  backButton: {
    marginTop: 5,
  },
  headerTextContainer: {
    marginLeft: 20,
    flex: 1,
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
  summaryContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryBox: {
    width: '48%',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
  },
  incomeBox: {
    backgroundColor: '#e6f4e8',
    borderColor: '#c6e4d2',
  },
  expenseBox: {
    backgroundColor: '#f8e6e6',
    borderColor: '#f2c7c7',
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  incomeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745',
  },
  expenseValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc3545',
  },
  balanceContainer: {
    width: '100%',
    backgroundColor: '#e6f4e8',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#c6e4d2',
    marginBottom: 20,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
  },
  balanceValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#28a745',
  },
  filtersContainer: {
    width: '100%',
    marginBottom: 20,
  },
  filtersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  filterButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
    marginRight: 5,
  },
  historyContainer: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  historySubtitle: {
    fontSize: 14,
    color: '#666',
  },
});

export default TransactionsScreen;