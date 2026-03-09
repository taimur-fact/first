import { Alert, Button, Text, View } from 'react-native';

const EmergencyScreen = () => (
  <View style={{ padding: 16 }}>
    <Text>Emergency contact button for urgent pet care.</Text>
    <Button title="Call Emergency" onPress={() => Alert.alert('Emergency', 'Call +1-000-000-0000')} />
  </View>
);

export default EmergencyScreen;
