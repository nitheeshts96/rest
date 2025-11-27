import React from 'react';
import { View, Text, Image, StyleSheet} from 'react-native';


const DishRow = ({ item}) => {
       
  return (
  <View style={styles.container}>
   
      <Image source={item.image} style={styles.image} />
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      </View>
      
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
});

export default DishRow;