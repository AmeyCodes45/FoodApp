import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Button} from 'react-native';
import CategoriesScreen from "./screens/CategoriesScreen";
import {NavigationContainer, useTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import MealsOverviewScreen from "./screens/MealsOverviewScreen";
import MealDeatilScreen from "./screens/MealDeatilScreen";
import {createDrawerNavigator} from "@react-navigation/drawer";
import FavoriteScreen from "./screens/FavoriteScreen";
import {Ionicons} from "@expo/vector-icons";

const Stack = createNativeStackNavigator();

const Drawer = createDrawerNavigator();


function DrawerNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerStyle: {backgroundColor: '#351401'},
                headerTintColor: 'white',
                sceneContainerStyle: {backgroundColor: '#755c4d'},
                drawerContentStyle:{backgroundColor: '#351401'},
                drawerInactiveTintColor: 'white',
                drawerActiveTintColor:"#351401",
                drawerActiveBackgroundColor: '#e4baa1',
            }}
        >
            <Drawer.Screen
                name="Categories"
                component={CategoriesScreen}
                options={{
                    title: 'All Categories',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="list"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
            <Drawer.Screen
                name="Favorites"
                component={FavoriteScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="star"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}


export default function App() {
    return (
        <>
            <StatusBar style='light'/>
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerStyle: {backgroundColor: '#351401'},
                        headerTintColor: 'white',
                        contentStyle: {backgroundColor: '#755c4d'},
                    }}
                >
                    <Stack.Screen
                        name='MealsCategories'
                        component={DrawerNavigator}
                        options={{
                            headerShown: false,
                        }}
                    />
                    <Stack.Screen
                        name='MealsOverviewScreen'
                        component={MealsOverviewScreen}
                    />
                    <Stack.Screen
                        name='MealsDetails'
                        component={MealDeatilScreen}
                        options={{
                            title: 'About the Meal',
                        }}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {},
});
