import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

//Screens Import
import UsersScreen from '../screens/Dashboard/UsersScreen';
import ChartsScreen from '../screens/Dashboard/ChartsScreen';
import LogsScreen from '../screens/Dashboard/LogsScreen';

//Screen names
const usersName = 'Users';
const chartsName = 'Charts';
const logsName = 'Logs';

const Tab = createBottomTabNavigator();

function BottomNavi() {
    return (
        <NavigationContainer> 
        <Tab.Navigator
            screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
                let iconName;
                let rn = route.name;

                if (rn === usersName) {
                iconName = focused ? 'people' : 'people-outline';

                } else if (rn === chartsName) {
                iconName = focused ? 'bar-chart' : 'bar-chart-outline';

                } else if (rn === logsName) {
                iconName = focused ? 'list' : 'list-outline';
                }

                return <Ionicons name={iconName} size={size} color={color} />;
            },
            })}>

            <Tab.Screen name={usersName} component={UsersScreen} />
            <Tab.Screen name={chartsName} component={ChartsScreen} />
            <Tab.Screen name={logsName} component={LogsScreen} />

        </Tab.Navigator>
        </NavigationContainer>
    );
}

export default BottomNavi;