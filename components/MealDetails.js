import {Text, View, StyleSheet} from 'react-native';

function MealDetails({duration, affordability, complexity, style, textstyle}) {
    return (
        <View style={[styles.deatils, style]}>
            <Text style={[styles.deatilItme, textstyle]}>{affordability}</Text>
            <Text style={[styles.deatilItme, textstyle]}>{complexity}</Text>
            <Text style={[styles.deatilItme, textstyle]}>{duration}m</Text>
        </View>
    );
}


export default MealDetails;

const styles = StyleSheet.create({
    deatils: {
        flexDirection: 'row',
        alignItems: "center",
        padding: 8,
        justifyContent: 'center',
    },
    deatilItme: {
        marginHorizontal: 4,
        fontSize: 12,

    },
});