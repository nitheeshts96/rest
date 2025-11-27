    // HomeScreen.js
    import React from 'react';
    import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
    const HomeScreen = ({ navigation }) => {
      const handleGetStarted = () => {
        // Navigate to another screen (e.g., 'WelcomeScreen')
        navigation.navigate('Welcome');
      };

      return (
        <View style={styles.container}>
          <Text style={styles.title}>Welcome to My Restaurant</Text>
          <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
        </View>
      );
    };

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        fontSize: 24,
        marginBottom: 20,
        color:'black'
      },
      button: {
        backgroundColor: 'white',
        borderWidth: 1, // Required to make the border visible
        borderColor: 'black', // Set your desired border color her
        paddingVertical: 5,
        paddingHorizontal: 30,
        borderRadius: 50, // A large value for a long, pill-shaped border radius
        alignItems: 'center',
        justifyContent: 'center',
        width:'90%',
        height:'7%',
        marginVertical: 10, // Example margin
      },
      buttonText: {
        color: 'black', // Example text color
        fontSize: 18,
        fontWeight: 'bold',
      },
    });

    export default HomeScreen;