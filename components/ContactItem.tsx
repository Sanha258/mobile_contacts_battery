import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type ContactProps = {
  contact: {
    id: string;
    name: string;
    phoneNumbers?: { number: string }[];
  };
};

export function ContactItem({ contact }: ContactProps) {
  const phone = contact.phoneNumbers?.[0]?.number ?? 'Sem telefone';

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{contact.name}</Text>
      <Text style={styles.phone}>{phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  phone: {
    fontSize: 14,
    color: '#555',
  },
});