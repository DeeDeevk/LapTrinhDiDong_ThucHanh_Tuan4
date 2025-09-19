import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const LoginScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>
      
      <View style={styles.inputContainer}>
        {/* <Icon name="user" size={20} color="#000" style={styles.icon} /> */}
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#000"
        />
      </View>

      <View style={styles.inputContainer}>
        {/* <Icon name="lock" size={20} color="#000" style={styles.icon} /> */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#000"
          secureTextEntry
        />
        {/* <TouchableOpacity>
          <Icon name="eye" size={20} color="#000" style={styles.icon} />
        </TouchableOpacity> */}
      </View>

      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Forgot your password?</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD700", // vàng, nếu muốn gradient có thể dùng LinearGradient
    alignItems: "center",
    justifyContent: "center",
    width: '100%',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EACF46",
    borderRadius: 4,
    marginBottom: 15,
    paddingHorizontal: 10,
    width: "100%",
    height: 50,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    color: "#000",
  },
  icon: {
    marginHorizontal: 5,
  },
  loginButton: {
    backgroundColor: "#000",
    paddingVertical: 12,
    borderRadius: 4,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },
  forgotPassword: {
    color: "#000",
    marginTop: 15,
    fontWeight: "600",
  },
});
