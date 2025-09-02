import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [isEmailSelected, setIsEmailSelected] = useState(true);

  const handleCreateAccountPress = () => {
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Logo */}
          <Text style={styles.logo}>
            <Text style={{ color: "#1E64F0" }}>Smart</Text>
            <Text style={{ color: "#28A745" }}>Cash</Text>
            
          </Text>

          {/* Título */}
          <Text style={styles.title}>Fazer Login</Text>
          <Text style={styles.subtitle}>
            Entre em sua conta para acessar seu dashboard financeiro
          </Text>

          {/* Botões de seleção */}
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                isEmailSelected && styles.toggleSelected,
              ]}
              onPress={() => setIsEmailSelected(true)}
            >
              <Text
                style={[
                  styles.toggleText,
                  isEmailSelected && styles.toggleTextSelected,
                ]}
              >
                Email
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.toggleButton,
                !isEmailSelected && styles.toggleSelectedAlt,
              ]}
              onPress={() => setIsEmailSelected(false)}
            >
              <Text
                style={[
                  styles.toggleText,
                  !isEmailSelected && styles.toggleTextSelectedAlt,
                ]}
              >
                Usuário
              </Text>
            </TouchableOpacity>
          </View>

          {/* Campo Email */}
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#888" />
            <TextInput
              placeholder={isEmailSelected ? "seu@email.com" : "Nome de usuário"}
              style={styles.input}
              keyboardType={isEmailSelected ? "email-address" : "default"}
            />
          </View>

          {/* Campo Senha */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#888" />
            <TextInput placeholder="Sua senha" style={styles.input} secureTextEntry />
          </View>

          {/* Botão Entrar */}
          <TouchableOpacity style={{ width: "100%", marginTop: 10 }}>
            <LinearGradient
              colors={["#1E64F0", "#28A745"]}
              style={styles.loginButton}
            >
              <Text style={styles.loginText}>Entrar</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Criar conta */}
          <Text style={styles.registerText}>
            Não tem uma conta?{" "}
            <Text
              style={{ color: "#1E64F0" }}
              onPress={handleCreateAccountPress}
            >
              Criar conta
            </Text>
          </Text>

          {/* Divider */}
          <Text style={styles.divider}>Entrar com</Text>

          {/* Botões sociais */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-google" size={22} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-facebook" size={22} color="#1877F2" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },
  logo: {
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 13,
    color: "#555",
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#1E64F0",
    marginHorizontal: 5,
    alignItems: "center",
  },
  toggleSelected: {
    backgroundColor: "#1E64F0",
  },
  toggleSelectedAlt: {
    backgroundColor: "#fff",
    borderColor: "#28A745",
  },
  toggleText: {
    fontSize: 14,
    color: "#1E64F0",
  },
  toggleTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },
  toggleTextSelectedAlt: {
    color: "#28A745",
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 10,
  },
  loginButton: {
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  registerText: {
    textAlign: "center",
    marginVertical: 15,
    fontSize: 14,
  },
  divider: {
    textAlign: "center",
    marginBottom: 10,
    fontSize: 13,
    color: "#555",
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 5,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginHorizontal: 10,
  },
});