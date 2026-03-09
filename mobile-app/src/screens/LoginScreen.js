import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import api, { setAuthToken } from '../services/api';
import colors from '../theme/colors';

const LoginScreen = ({ navigation, setToken, setRole }) => {
  const [email, setEmail] = useState('owner@clinic.com');
  const [password, setPassword] = useState('Password123!');

  const login = async () => {
    try {
      const res = await api.post('/auth/login', { email, password });
      setToken(res.data.token);
      setAuthToken(res.data.token);
      setRole(res.data.user.role);
    } catch (err) {
      Alert.alert('Login Failed', err.response?.data?.message || 'Unknown error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Family Pet Clinic</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Login" onPress={login} color={colors.blue} />
      <Button title="Create Account" onPress={() => navigation.navigate('Register')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16, backgroundColor: colors.white },
  title: { fontSize: 28, marginBottom: 16, color: colors.blue, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 12, padding: 10 }
});

export default LoginScreen;
