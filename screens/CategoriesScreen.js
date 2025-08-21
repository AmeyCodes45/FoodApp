// import { FlatList } from "react-native";
// import { CATEGORIES } from '../data/dummy-data';
// import CategoryGirdTile from "../components/CategoryGirdTile";
//
// function CategoriesScreen({ navigation }) {
//     function renderCategoryItem(itemData) {
//         function PressHandler() {
//             navigation.navigate('MealsOverviewScreen', {
//                 categoryID: itemData.item.id,
//             });
//         }
//         return (
//             <CategoryGirdTile
//                 title={itemData.item.title}
//                 color={itemData.item.color}
//                 onPress={PressHandler}
//             />
//         );
//     }
//
//     return (
//         <FlatList
//             data={CATEGORIES}
//             keyExtractor={(item) => item.id}
//             renderItem={renderCategoryItem}
//             numColumns={2}
//         />
//     );
// }
//
// export default CategoriesScreen;


import { FlatList, View, StyleSheet } from "react-native";
import { CATEGORIES } from '../data/dummy-data';
import CategoryGirdTile from "../components/CategoryGirdTile";

function CategoriesScreen({ navigation }) {
    function renderCategoryItem(itemData) {
        function PressHandler() {
            navigation.navigate('MealsOverviewScreen', {
                categoryID: itemData.item.id,
            });
        }
        return (
            <CategoryGirdTile
                title={itemData.item.title}
                color={itemData.item.color}
                onPress={PressHandler}
            />
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={CATEGORIES}
                keyExtractor={(item) => item.id}
                renderItem={renderCategoryItem}
                numColumns={2}
            />
        </View>
    );
}

export default CategoriesScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#755c4d', // only this screen
    },
});
