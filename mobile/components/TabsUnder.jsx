import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { COLORS } from '../constants/colors'; 

const BottomNav = () => {
  return (
    <View style={styles.container}>
      <Link href="/" asChild>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons 
            name="restaurant-outline" 
            size={24} 
            color={COLORS.text} 
            style={{ marginTop: -15 }} 
          />
          <Text style={styles.label}>Recipes</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/search" asChild>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons 
            name="search-outline" 
            size={24} 
            color={COLORS.text} 
            style={{ marginTop: -15 }} 
          />
          <Text style={styles.label}>Search</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/favorites" asChild>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons 
            name="heart-outline" 
            size={24} 
            color={COLORS.text} 
            style={{ marginTop: -15 }} 
          />
          <Text style={styles.label}>Favorites</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: COLORS.background,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  navItem: {
    alignItems: 'center',
    paddingBottom: 15,
    backgroundColor: COLORS.background
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    color: COLORS.text,
  },
});

export default BottomNav;
