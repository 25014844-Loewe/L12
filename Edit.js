import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { datasource } from './Data.js';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [cardNumber, setCardNumber] = useState(route.params.cardNumber);
    const [imageUrl, setImageUrl] = useState(route.params.imageUrl);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokemon Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Card Number:</Text>
            <TextInput
                style={styles.input}
                value={cardNumber}
                onChangeText={(text) => setCardNumber(text)}
            />

            <Text style={styles.label}>Image URL:</Text>
            <TextInput
                style={styles.input}
                value={imageUrl}
                onChangeText={(text) => setImageUrl(text)}
            />

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.type == 'ELECTRIC') {
                                indexnum = 0;
                            }
                            datasource[indexnum].data[route.params.index].name = name;
                            datasource[indexnum].data[route.params.index].cardNumber = cardNumber;
                            datasource[indexnum].data[route.params.index].imageUrl = imageUrl;
                            navigation.navigate('Home');
                        }}
                    />
                </View>

                <View style={styles.buttonWrapper}>
                    <Button
                        title="Delete"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.type == 'ELECTRIC') {
                                indexnum = 0;
                            }
                            Alert.alert('Are you sure?', '', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        datasource[indexnum].data.splice(route.params.index, 1);
                                        navigation.navigate('Home');
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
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
    buttonRow: {
        flexDirection: 'row',
        marginTop: 15,
    },
    buttonWrapper: {
        margin: 10,
        flex: 1,
    },
});

export default Edit;