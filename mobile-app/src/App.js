import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useState } from 'react';
import { View, Text } from 'react-native';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import PetsScreen from './screens/PetsScreen';
import AppointmentsScreen from './screens/AppointmentsScreen';
import RecordsScreen from './screens/RecordsScreen';
import ChatScreen from './screens/ChatScreen';
import EmergencyScreen from './screens/EmergencyScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const DoctorScreen = () => <View style={{ padding: 20 }}><Text>Doctor Dashboard (daily appointments)</Text></View>;

const OwnerTabs = () => (
  <Tabs.Navigator>
    <Tabs.Screen name="Pets" component={PetsScreen} />
    <Tabs.Screen name="Appointments" component={AppointmentsScreen} />
    <Tabs.Screen name="Records" component={RecordsScreen} />
    <Tabs.Screen name="Chat" component={ChatScreen} />
    <Tabs.Screen name="Emergency" component={EmergencyScreen} />
  </Tabs.Navigator>
);

export default function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState('owner');

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!token ? (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} setToken={setToken} setRole={setRole} />}
            </Stack.Screen>
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : role === 'doctor' ? (
          <Stack.Screen name="Doctor" component={DoctorScreen} />
        ) : (
          <Stack.Screen name="Owner" component={OwnerTabs} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
