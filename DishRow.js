import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import { useNavigation } from '@react-navigation/native'; // useNavigation hook


const DishRow = ({ item, onAddToCart}) => {
const navigation = useNavigation()       // Navigate to another screen (e.g., 'WelcomeScreen')
       
  return (
  <View style={styles.container}>
   
    <TouchableOpacity onPress={() => navigation.navigate('Mypage')}>
      <Image source={item.image} style={styles.image} />
    </TouchableOpacity>
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      </View>
      <TouchableOpacity style={styles.addButton} onPress={() => onAddToCart(item)}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex:'1',
    flexDirection: 'column',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: 'white',
  },
  image: {
    width: 400,
    height: 300,
    borderRadius: 8,
    marginRight: 0,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#ff6347', // Restaurant brand color
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 20,
    lineHeight: 22, // Adjust line height for better centering
  },
});

export default DishRow;
