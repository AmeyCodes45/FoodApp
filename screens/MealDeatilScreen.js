import {useLayoutEffect} from "react";
import {View, Text, Image, StyleSheet, ScrollView} from "react-native";
import {MEALS} from '../data/dummy-data';
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from '../components/MealDetail/List';
import IconButton from "../components/IconButton";

function MealDeatilScreen({route, navigation}) {

    const mealId = route.params.mealId;

    const selectedMeals = MEALS.find(meal => meal.id === mealId);


    function headerButtonPressHandler() {
        console.log("preessed");
    }

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => {
                return <IconButton icon="star" color="white" onPress={headerButtonPressHandler}/>
            }

        });
    }, [navigation, headerButtonPressHandler]);

    return (
        <ScrollView style={styles.root}>
            <Image style={styles.image} source={selectedMeals.image}/>
            <Text style={styles.title}>{selectedMeals.title}</Text>
            <MealDetails
                duration={selectedMeals.duration}
                affordability={selectedMeals.affordability}
                complexity={selectedMeals.complexity}
                textstyle={styles.detailText}
            />
            <View style={styles.listoutercont}>
                <View style={styles.listcont}>
                    <Subtitle> Ingredient </Subtitle>
                    <List data={selectedMeals.ingredients}/>
                    <Subtitle> Steps </Subtitle>
                    <List data={selectedMeals.steps}/>
                </View>
            </View>
        </ScrollView>
    );

}


export default MealDeatilScreen;

const styles = StyleSheet.create({
    root: {
        marginBottom: 32,
    },
    image: {
        width: '100%',
        height: 350,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 24,
        margin: 8,
        textAlign: 'center',
        color: 'white',
    },
    detailText: {
        color: 'white',
    },
    listcont: {
        width: '80%',
    },
    listoutercont: {
        alignItems: "center",
    },
});