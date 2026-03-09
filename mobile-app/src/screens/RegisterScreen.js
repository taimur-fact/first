import { useState } from 'react';
import { Alert, Button, TextInput, View } from 'react-native';
import api from '../services/api';

const RegisterScreen = ({ navigation }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'owner' });

  const register = async () => {
    try {
      await api.post('/auth/register', form);
      Alert.alert('Success', 'Account created');
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'Failed');
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: 'center' }}>
      <TextInput placeholder="Full name" value={form.name} onChangeText={(name) => setForm({ ...form, name })} />
      <TextInput placeholder="Email" value={form.email} onChangeText={(email) => setForm({ ...form, email })} />
      <TextInput placeholder="Password" secureTextEntry value={form.password} onChangeText={(password) => setForm({ ...form, password })} />
      <Button title="Register" onPress={register} />
    </View>
  );
};

export default RegisterScreen;
