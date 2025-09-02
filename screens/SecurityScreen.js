// src/screens/SecurityScreen.js
import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
    TextInput,
    ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft, Shield, Eye } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const SecurityScreen = ({ navigation }) => {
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

                {/* Seção de Segurança - Contêiner com gradiente na borda */}
                <LinearGradient
                    colors={['#A8C0FF', '#79d282']} // Cores do gradiente para a borda externa da caixa
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.infoBoxGradientOuter} // Estilo para o gradiente externo
                >
                    <View style={styles.infoBox}>
                        <View style={styles.infoTitleContainer}>
                            <Shield size={24} color="#333" style={{ marginRight: 8 }} />
                            <Text style={styles.infoTitle}>Segurança</Text>
                        </View>
                        <Text style={styles.infoSubtitle}>Altere a sua senha de acesso</Text>

                        <Text style={styles.inputLabel}>Senha atual</Text>
                        <LinearGradient
                            colors={['#A8C0FF', '#79d282']} // Gradiente para a borda do input
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.inputGradientBorder} // Estilo para a borda gradiente do input
                        >
                            <View style={styles.inputWrapper}>
                                <TextInput style={styles.input} secureTextEntry={true} placeholderTextColor="#999" />
                                <TouchableOpacity style={styles.eyeIcon}>
                                    <Eye size={20} color="#999" />
                                </TouchableOpacity>
                            </View>
                        </LinearGradient>

                        <Text style={styles.inputLabel}>Nova senha</Text>
                        <LinearGradient
                            colors={['#A8C0FF', '#79d282']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.inputGradientBorder}
                        >
                            <View style={styles.inputWrapper}>
                                <TextInput style={styles.input} secureTextEntry={true} placeholderTextColor="#999" />
                                <TouchableOpacity style={styles.eyeIcon}>
                                    <Eye size={20} color="#999" />
                                </TouchableOpacity>
                            </View>
                        </LinearGradient>

                        <Text style={styles.inputLabel}>Confirmar a nova senha</Text>
                        <LinearGradient
                            colors={['#A8C0FF', '#79d282']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.inputGradientBorder}
                        >
                            <View style={styles.inputWrapper}>
                                <TextInput style={styles.input}
                                    secureTextEntry={true} placeholderTextColor="#999" />
                                <TouchableOpacity style={styles.eyeIcon}>
                                    <Eye size={20} color="#999" />
                                </TouchableOpacity>
                            </View>
                        </LinearGradient>
                    </View>
                </LinearGradient>

                {/* Botão de Alterar Senha */}
                <TouchableOpacity style={styles.changePasswordButton}>
                    <Shield size={20} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.changePasswordButtonText}>Alterar Senha</Text>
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
    infoBoxGradientOuter: { // Estilo para a borda gradiente da caixa externa
        borderRadius: 12,
        padding: 2, // Espessura da borda do gradiente externo
        marginBottom: 20,
    },
    infoBox: {
        backgroundColor: '#fff', // Fundo branco dentro da borda de gradiente externa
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
    inputLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#555',
        marginTop: 15,
        marginBottom: 5,
    },
    inputGradientBorder: { // Estilo para a borda gradiente dos inputs
        borderRadius: 8,
        padding: 1, // Espessura da borda do gradiente do input
        marginBottom: 10, // Margem entre os inputs
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff', // Fundo branco para o inputWrapper dentro do gradiente
        borderRadius: 7, // Arredondamento menor que o do gradiente para criar a borda
        // Remover borderWidth e borderColor daqui, pois o gradiente faz o papel da borda
    },
    input: {
        flex: 1,
        paddingVertical: 2,
        paddingHorizontal: 10, // Adicionei padding horizontal para o texto
        fontSize: 16,
        color: '#333',
    },
    eyeIcon: {
        padding: 10, // Aumentei o padding para facilitar o clique
    },
    changePasswordButton: {
        backgroundColor: '#333',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    changePasswordButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default SecurityScreen;