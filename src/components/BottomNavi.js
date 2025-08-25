import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { STRINGS } from '../text/strings';
import UsersScreen from '../screens/Dashboard/UsersScreen';
import ChartsScreen from '../screens/Dashboard/ChartsScreen';
import LogsScreen from '../screens/Dashboard/LogsScreen';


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

                if (rn === STRINGS.USERS_TAB) {
                iconName = focused ? 'people' : 'people-outline';

                } else if (rn === STRINGS.CHARTS_TAB) {
                iconName = focused ? 'bar-chart' : 'bar-chart-outline';

                } else if (rn === STRINGS.LOGS_TAB) {
                iconName = focused ? 'list' : 'list-outline';
                }

                return <Ionicons name={iconName} size={size} color={color} />;
            },
            })}>

            <Tab.Screen name={STRINGS.USERS_TAB} component={UsersScreen} />
            <Tab.Screen name={STRINGS.CHARTS_TAB} component={ChartsScreen} />
            <Tab.Screen name={STRINGS.LOGS_TAB} component={LogsScreen} />

        </Tab.Navigator>
        </NavigationContainer>
    );
}

export default BottomNavi;