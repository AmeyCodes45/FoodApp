import {StyleSheet,View, Text} from 'react-native';

function FavoriteScreen(){
    return (
        <View style={styles.container}>
        <Text > hello </Text>
        </View>
    );
}




export default FavoriteScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#755c4d', // only this screen
    },
});