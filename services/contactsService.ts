import * as Contacts from 'expo-contacts';

export async function getContacts() {
  const { status } = await Contacts.requestPermissionsAsync();

  if (status !== 'granted') {
    throw new Error('Permissão negada');
  }

  const { data } = await Contacts.getContactsAsync({
    fields: [
      Contacts.Fields.PhoneNumbers,
      Contacts.Fields.Name, // no Android
    ],
  });

  return data;
}