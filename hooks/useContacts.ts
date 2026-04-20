import { useState } from 'react';
import { getContacts } from '../services/contactsService';

export function useContacts() {
  const [contacts, setContacts] = useState<any[]>([]);

  async function loadContacts() {
    try {
      const data = await getContacts();

      console.log('TOTAL CONTATOS RETORNADOS:', data.length);
      console.log('PRIMEIRO CONTATO:', data[0]);

      setContacts(data);
    } catch (error) {
      console.log('ERRO AO BUSCAR CONTATOS:', error);
    }
  }

  return {
    contacts,
    loadContacts,
  };
}