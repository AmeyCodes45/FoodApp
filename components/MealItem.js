import {View, Text, StyleSheet, Pressable, Image, Platform} from "react-native";
import { useNavigation} from "@react-navigation/native";
import MealDetails from "../components/MealDetails";
function MealItem({id,title, image, complexity, affordability, duration}) {

    const navigation = useNavigation();

    function selectMealHandler(){
        navigation.navigate('MealsDetails',{
            mealId :id
        });
    }




    return (
        <View style={styles.mealitem}>
            <Pressable android_ripple={{color: "#ccc"}}
                       style={({pressed}) =>  pressed ? styles.buttonPressed : null}
                       onPress={selectMealHandler}
            >
                <View style={styles.innercontainer}>
                    <View>
                        <Image source={image} style={styles.image} />
                        <Text style={styles.title}>{title}</Text>
                    </View>
                    <MealDetails
                        duration={duration}
                        affordability={affordability}
                        complexity={complexity}
                    />
                </View>
            </Pressable>
        </View>
    );
}

export default MealItem;

const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: 200,
    },
    innercontainer:{
        borderRadius:8,
        overflow: 'hidden'
    },
    title: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 18,
        margin: 8,
    },
    mealitem:{
        margin:10,
        borderRadius:8,
        overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
        backgroundColor:'white',
        elevation:4,
        shadowColor: 'black',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.35,
        shadowRadius: 16,
    },

    buttonPressed:{
        opacity: 0.5,
    },
});
