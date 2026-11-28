import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const PokemonBox = ({ name, imageUrl }) => {
    return (
        <View style={styles.cardContainer}>
            <Text style={styles.nameText}>{name}</Text>
            <Image source={{ uri: imageUrl }} style={styles.cardImage} />
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'lightgrey',
        borderWidth: 1,
        borderColor: 'grey',
        marginVertical: 8,
        marginHorizontal: 16,
        paddingLeft: 16,
    },
    nameText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    cardImage: {
        width: 100,
        height: 140,
    },
});

export default PokemonBox;