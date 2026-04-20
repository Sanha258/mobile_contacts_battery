import React from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { BatteryCard } from '../../components/BatteryCard';
import { ContactItem } from '../../components/ContactItem';
import { useBattery } from '../../hooks/useBattery';
import { useContacts } from '../../hooks/useContacts';

export default function HomeScreen() {
  const { level, state, refresh } = useBattery();
  const { contacts, loadContacts } = useContacts();

  return (
    <View style={styles.container}>
      <BatteryCard level={level} state={state} onRefresh={refresh} />

      <Button title="Carregar Contatos" onPress={loadContacts} />
      <Text>Contatos encontrados: {contacts.length}</Text>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactItem contact={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});