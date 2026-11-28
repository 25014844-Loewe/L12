import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [type, setType] = useState('ELECTRIC');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokemon Name:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setName(text)}
                value={name}
            />

            <Text style={styles.label}>Card Number:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setCardNumber(text)}
                value={cardNumber}
            />

            <Text style={styles.label}>Image URL:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setImageUrl(text)}
                value={imageUrl}
            />

            <Text style={styles.label}>Type:</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={type}
                    onValueChange={(value) => setType(value)}
                >
                    <Picker.Item label="ELECTRIC" value="ELECTRIC" />
                    <Picker.Item label="FIRE" value="FIRE" />
                </Picker>
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="Submit"
                    onPress={() => {
                        let item = {
                            name: name,
                            cardNumber: cardNumber,
                            imageUrl: imageUrl,
                        };
                        let indexnum = 1;
                        if (type == 'ELECTRIC') {
                            indexnum = 0;
                        }
                        datasource[indexnum].data.push(item);
                        navigation.navigate('Home');
                    }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 50,
        backgroundColor: 'white',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: 'black',
        padding: 8,
        marginBottom: 10,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: 'black',
        marginBottom: 20,
    },
    buttonContainer: {
        marginTop: 10,
    },
});

export default Add;