import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import Menu from './Menu';
const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
     
      <View style={styles.content}>
        <Menu />
      </View>
    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', // Light gray background
  },
 
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    //padding: 10,
  },
});

export default HomeScreen;