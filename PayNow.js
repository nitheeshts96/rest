import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const StyledPayNowButton = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>Pay Now</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF', // A common blue for action buttons
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10, // Slightly rounded corners
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', // Optional: Add a subtle shadow for depth
    shadowOffset: {
    width: 0,
    height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default StyledPayNowButton;