import { StyleSheet } from 'react-native';
import { typography } from '../../theme/index.js';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: typography.fontSize.xl,
        fontWeight: 'bold'
    }
});
