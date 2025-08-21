import {useLayoutEffect} from 'react';
import {CATEGORIES, MEALS} from '../data/dummy-data';
import { View, StyleSheet, FlatList } from "react-native";
import MealItem from "../components/MealItem";

function MealsOverviewScreen({ route, navigation }) {

    const catid = route.params.categoryID;

    const displayedMeals = MEALS.filter((mealItem) => {
        return mealItem.categoryIds.indexOf(catid) >= 0;
    });

    useLayoutEffect(() => {
        const categoryTitle = CATEGORIES.find((category) => category.id === catid).title;

        navigation.setOptions({
            title: categoryTitle,
        })
    },[catid,navigation]);

    ;

    function renderMealItem(itemData) {

        const item = itemData.item;

        const mealItemData = {
            id: item.id,
            title: item.title,
            image: item.image,
            affordability: item.affordability,
            duration: item.duration,
            Complexity: item.complexity,
        }

        return <MealItem  {...mealItemData} />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={displayedMeals}
                keyExtractor={(item) => item.id}
                renderItem={renderMealItem}
            />
        </View>
    );
}

export default MealsOverviewScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
});
