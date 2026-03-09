import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import api from '../services/api';

const PetsScreen = () => {
  const [pets, setPets] = useState([]);
  const [name, setName] = useState('');

  const load = async () => {
    const res = await api.get('/pets');
    setPets(res.data);
  };

  useEffect(() => { load(); }, []);

  const addPet = async () => {
    await api.post('/pets', { name, species: 'dog' });
    setName('');
    load();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput placeholder="Pet name" value={name} onChangeText={setName} />
      <Button title="Add Pet" onPress={addPet} />
      <FlatList data={pets} keyExtractor={(item) => item._id} renderItem={({ item }) => <Text>{item.name} ({item.breed || 'N/A'})</Text>} />
    </View>
  );
};

export default PetsScreen;
