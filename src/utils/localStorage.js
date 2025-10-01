import AsyncStorage from '@react-native-async-storage/async-storage';

export const getCachedInsight = async (key) => {
    try {
        const cachedInsight = await AsyncStorage.getItem(key);
        return cachedInsight;
    } catch (error) {
        console.error('Failed to get cached insight:', error);
        return null;
    }
};

export const setCachedInsight = async (key, insight) => {
    try {
        await AsyncStorage.setItem(key, insight);
    } catch (error) {
        console.error('Failed to set cached insight:', error);
    }
};
