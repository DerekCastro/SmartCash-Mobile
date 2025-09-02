// src/screens/GoalsScreen.js
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  ProgressBarAndroid,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Target, TrendingUp, Calendar, Trash2, Plus } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const GoalsScreen = ({ navigation }) => {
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
            <Text style={styles.headerTitle}>Minhas Metas</Text>
            <Text style={styles.headerSubtitle}>Defina e acompanhe seus objetivos financeiros</Text>
          </View>
        </View>

        {/* Resumo de Metas */}
        <View style={styles.summaryContainer}>
          <View style={[styles.summaryBox, styles.activeGoalsBox]}>
            <Text style={styles.summaryValue}>1</Text>
            <View style={styles.summaryLabelContainer}>
              <Text style={styles.summaryLabel}>Metas Ativas</Text>
              <Target size={20} color="#007bff" />
            </View>
          </View>
          <View style={[styles.summaryBox, styles.completedGoalsBox]}>
            <Text style={styles.summaryValue}>0</Text>
            <View style={styles.summaryLabelContainer}>
              <Text style={styles.summaryLabel}>Metas Concluídas</Text>
              <TrendingUp size={20} color="#28a745" />
            </View>
          </View>
        </View>

        {/* Total Economizado */}
        <View style={styles.totalSavingsContainer}>
          <Text style={styles.totalSavingsLabel}>Total Economizado</Text>
          <Text style={styles.totalSavingsValue}>R$ 11.700,00</Text>
        </View>

        {/* Meta Individual (Emergência) */}
        <View style={styles.goalItemContainer}>
          <View style={styles.goalItemHeader}>
            <Text style={styles.goalItemTitle}>Emergência</Text>
            <View style={styles.goalItemStatus}>
              <Text style={styles.goalItemStatusText}>Ativa</Text>
              <TouchableOpacity>
                <Trash2 size={24} color="#6c757d" />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.goalItemDescription}>Reserva de emergência para 6 meses</Text>
          <View style={styles.goalProgress}>
            <Text style={styles.goalProgressText}>
              Progresso
            </Text>
            <Text style={styles.goalProgressValue}>
              R$ 8.500,00 / R$ 15.000,00
            </Text>
          </View>
          {Platform.OS === 'android' ? (
            <ProgressBarAndroid
              styleAttr="Horizontal"
              indeterminate={false}
              progress={0.567}
              color="#28a745"
              style={styles.progressBar}
            />
          ) : (
            <View style={styles.iosProgressBarBackground}>
              <View style={[styles.iosProgressBar, { width: '56.7%' }]} />
            </View>
          )}
          <Text style={styles.goalProgressPercentage}>56.7% concluído</Text>
          <View style={styles.goalDetailsRow}>
            <Calendar size={18} color="#666" />
            <Text style={styles.goalDetailsText}>Prazo: 30/12/2025</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Plus size={20} color="#fff" />
            <Text style={styles.addButtonText}>Adicionar</Text>
          </TouchableOpacity>
        </View>

        {/* Botão de Nova Meta */}
        <TouchableOpacity style={styles.newGoalButton}>
          <Plus size={20} color="#fff" />
          <Text style={styles.newGoalButtonText}>Nova Meta</Text>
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
  summaryContainer: {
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
  activeGoalsBox: {
    backgroundColor: '#f0f8ff',
    borderColor: '#b3d9ff',
  },
  completedGoalsBox: {
    backgroundColor: '#e6f4e8',
    borderColor: '#c6e4d2',
  },
  summaryLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  totalSavingsContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  totalSavingsLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  totalSavingsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28a745',
  },
  goalItemContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#eee',
  },
  goalItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  goalItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  goalItemStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalItemStatusText: {
    backgroundColor: '#e0f7f0',
    color: '#28a745',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 10,
    fontSize: 12,
    fontWeight: 'bold',
  },
  goalItemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  goalProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  goalProgressText: {
    fontSize: 14,
    color: '#333',
  },
  goalProgressValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  progressBar: {
    width: '100%',
    marginBottom: 10,
  },
  iosProgressBarBackground: {
    height: 8,
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 10,
  },
  iosProgressBar: {
    height: '100%',
    backgroundColor: '#28a745',
    borderRadius: 4,
  },
  goalProgressPercentage: {
    fontSize: 12,
    color: '#28a745',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  goalDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  goalDetailsText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#28a745',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  newGoalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007bff',
    paddingVertical: 12,
    borderRadius: 12,
  },
  newGoalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default GoalsScreen;