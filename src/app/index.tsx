import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import ItemCard from '@/components/ItemCard';
import { Item } from '@/types';

const STARTER_ITEMS: Item[] = [
  { id: '1', title: 'Blue water bottle', place: 'Library, 2nd floor' },
  { id: '2', title: 'Student card', place: 'Cafeteria' },
  { id: '3', title: 'USB-C charger', place: 'Room B12' },
  { id: '4', title: 'Black umbrella', place: 'Amphitheatre A' },
];

export default function Index() {
  const [items, setItems] = useState<Item[]>(STARTER_ITEMS);
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');

  const canAdd = title.trim() !== '' && place.trim() !== '';

  function addItem() {
    if (!canAdd) return;
    const newItem: Item = {
      id: Date.now().toString(),
      title: title.trim(),
      place: place.trim(),
    };
    setItems([newItem, ...items]);
    setTitle('');
    setPlace('');
  }

  function removeItem(id: string) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.count}>{items.length} items reported</Text>
      <Text style={styles.hint}>Long press a card to remove it.</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="What did you find?"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Where?"
          value={place}
          onChangeText={setPlace}
        />
        <Pressable
          style={[styles.button, !canAdd && styles.buttonDisabled]}
          onPress={addItem}
          disabled={!canAdd}
        >
          <Text style={styles.buttonText}>Add item</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onLongPress={() => removeItem(item.id)}
            style={({ pressed }) => pressed && styles.cardPressed}
          >
            <ItemCard title={item.title} place={item.place} />
          </Pressable>
        )}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={<Text>Nothing reported yet.</Text>}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef2ff',
  },
  count: {
    color: '#3730a3',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },
  hint: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: -8,
    marginBottom: 12,
  },
  cardPressed: {
    opacity: 0.6,
  },
  form: {
    gap: 8,
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  separator: {
    height: 10,
  },
});
