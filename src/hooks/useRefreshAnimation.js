import { useRef, useCallback } from 'react';
import { Animated } from 'react-native';

/**
 * Custom hook for refresh button rotation animation
 * 
 * Provides a smooth 360-degree rotation animation for refresh icons.
 * Reusable across components that need refresh functionality.
 * 
 * @param {Function} onRefresh - Optional callback to execute when refresh is triggered
 * @returns {Object} - Contains rotate style and triggerRefresh function
 */
export const useRefreshAnimation = (onRefresh) => {
    // State, refs, variables
    const rotateAnim = useRef(new Animated.Value(0)).current;

    // Custom functions
    const triggerRefresh = useCallback(() => {
        if (onRefresh) {
            onRefresh();
        }
        
        Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start(() => {
            rotateAnim.setValue(0);
        });
    }, [rotateAnim, onRefresh]);

    // Rotation interpolation
    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return {
        rotate,
        triggerRefresh,
    };
};
