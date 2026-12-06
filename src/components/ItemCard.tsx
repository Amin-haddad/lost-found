import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  place: string;
};

export default function ItemCard({ title, place }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.place}>📍 {place}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderLeftWidth: 5,
    borderLeftColor: '#4f46e5',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1e1b4b',
  },
  place: {
    marginTop: 6,
    color: '#4b5563',
    fontSize: 14,
  },
});
