import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function UnitConverter() {
  const [kmInputValue, setKmInputValue] = useState('');
  const [kmConvertedValue, setKmConvertedValue] = useState('');
  const [kgInputValue, setKgInputValue] = useState('');
  const [kgConvertedValue, setKgConvertedValue] = useState('');

  const convertKmToMiles = () => {
    const km = parseFloat(kmInputValue);
    if (!isNaN(km)) {
      const miles = km * 0.621371; // More accurate conversion factor
      setKmConvertedValue(`${miles.toFixed(4)} miles`);
    } else {
      setKmConvertedValue('Invalid input');
    }
  };

  const convertKgToPounds = () => {
    const kg = parseFloat(kgInputValue);
    if (!isNaN(kg)) {
      const pounds = kg * 2.20462;
      setKgConvertedValue(`${pounds.toFixed(4)} pounds`);
    } else {
      setKgConvertedValue('Invalid input');
    }
  };

  const clearFields = () => {
    setKmInputValue('');
    setKmConvertedValue('');
    setKgInputValue('');
    setKgConvertedValue('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Unit Converter</Text>
      
      {/* Kilometers to Miles Converter */}
      <View style={styles.converterCard}>
        <Text style={styles.converterTitle}>Kilometers to Miles</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter kilometers"
          keyboardType="numeric"
          value={kmInputValue}
          onChangeText={setKmInputValue}
        />
        <TouchableOpacity style={styles.convertButton} onPress={convertKmToMiles}>
          <Text style={styles.buttonText}>Convert</Text>
        </TouchableOpacity>
        <Text style={styles.resultText}>{kmConvertedValue}</Text>
      </View>
      
      {/* Kilograms to Pounds Converter */}
      <View style={styles.converterCard}>
        <Text style={styles.converterTitle}>Kilograms to Pounds</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter kilograms"
          keyboardType="numeric"
          value={kgInputValue}
          onChangeText={setKgInputValue}
        />
        <TouchableOpacity style={styles.convertButton} onPress={convertKgToPounds}>
          <Text style={styles.buttonText}>Convert</Text>
        </TouchableOpacity>
        <Text style={styles.resultText}>{kgConvertedValue}</Text>
      </View>
      
      {/* Clear Button */}
      <TouchableOpacity style={styles.clearButton} onPress={clearFields}>
        <Text style={styles.buttonText}>Clear All</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f7fa',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginVertical: 20,
    textAlign: 'center',
  },
  converterCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  converterTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#dfe6e9',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#f8f9fa',
  },
  convertButton: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#2c3e50',
    textAlign: 'center',
    marginTop: 10,
    minHeight: 25,
  },
});