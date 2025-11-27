import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import DishRow from './DishRow'; // Import the DishRow component

const menuItems = [
  {
    id: '1',
    name: 'Spaghetti Bolognese',
    description: 'Classic rich meat sauce with spaghetti.',
    price: 12.99,
    image: require('../assets/Dish.jpg'), // Use a local image or a URI
  },
  {
    id: '2',
    name: 'Chicken Continental',
    description: 'Fresh Chicken Continental.',
    price: 56.99,
    image: require('../assets/Chicken.jpg'), // Use a local image or a URI
  },
  {
    id: '3',
    name: 'Tomato Basil Chicken',
    description: 'New Receipe using Tomato.',
    price: 441.99,
    image: require('../assets/Tomato.jpg'), // Use a local image or a URI
  },
  // Add more items...
];

const MenuScreen = () => {
  const handleAddToCart = (item) => {
    console.log(`Added ${item.name} to cart!`);
    // Implement Redux or Context API logic here to update cart state
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DishRow item={item} onAddToCart={handleAddToCart} />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width:'110%',
    backgroundColor: 'white',
  },
  listContent: {
    paddingVertical: 10,
  },
});

export default MenuScreen;
