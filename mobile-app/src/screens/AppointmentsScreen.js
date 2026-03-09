import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import api from '../services/api';

const AppointmentsScreen = () => {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState('2026-01-01');
  const [timeSlot, setTimeSlot] = useState('10:00');

  const load = async () => {
    const res = await api.get('/appointments');
    setAppointments(res.data);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    // Requires valid pet and doctor IDs in real deployment.
    await api.post('/appointments', { pet: 'PET_ID', doctor: 'DOCTOR_ID', date, timeSlot, reason: 'Checkup' });
    load();
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
      <TextInput value={timeSlot} onChangeText={setTimeSlot} placeholder="HH:mm" />
      <Button title="Book Appointment" onPress={create} />
      <FlatList data={appointments} keyExtractor={(item) => item._id} renderItem={({ item }) => <Text>{item.date} {item.timeSlot} - {item.status}</Text>} />
    </View>
  );
};

export default AppointmentsScreen;
