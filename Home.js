import React from 'react';
import { StyleSheet, Text, View, SectionList, Button, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import PokemonBox from './components/PokemonBox';
import { datasource } from './Data.js';

const Home = ({ navigation }) => {
    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        name: item.name,
                        cardNumber: item.cardNumber,
                        imageUrl: item.imageUrl,
                    });
                }}
            >
                <PokemonBox
                    name={item.name}
                    cardNumber={item.cardNumber}
                    imageUrl={item.imageUrl}
                />
            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({ section: { title, bgcolor, icon } }) => {
        return (
            <View style={[styles.headerContainer, { backgroundColor: bgcolor }]}>
                <MaterialCommunityIcons name={icon} size={22} color="black" />
                <Text style={styles.headerText}>{title}</Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
                <Button
                    title="add pokemon"
                    onPress={() => {
                        navigation.navigate('Add');
                    }}
                />
            </View>

            <SectionList
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                keyExtractor={(item, index) => item.name + index}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingTop: 50,
    },
    buttonContainer: {
        paddingHorizontal: 18,
        marginBottom: 10,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        marginHorizontal: 16,
        marginTop: 15,
        borderWidth: 1,
        borderColor: 'black',
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginLeft: 8,
        color: 'black',
    },
});

export default Home;