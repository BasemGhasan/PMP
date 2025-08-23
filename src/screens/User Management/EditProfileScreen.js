import * as React from 'react';
import {
    View,
    StyleSheet,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    SafeAreaView
} from 'react-native';
import Header from '../../components/Header';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import CustomLink from '../../components/CustomLink';
import CustomAppbar from '../../components/CustomAppbar';
import { colors, spacing, layout, typography, shadows, borders } from '../../theme';

import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen() {
    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={styles.safeAreaTop} />
            <CustomAppbar
                title="Manage Profile"
                backIcon="chevron-back-outline"
            />
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.pfpContianer}>
                        <Ionicons
                            name={'person-circle-outline'}
                            size={layout.icon.profile}
                            color={'black'}
                        />
                    </View>
                    <CustomLink
                        text='Change'
                        textStyle={styles.changeBtn}
                        style={styles.changeBtnContainer}
                    />
                    <View style={styles.inputContainer}>
                        <CustomInput
                            label='Full Name'
                        />
                        <CustomInput
                            label='Email Address'
                        />
                    </View>
                    <View style={styles.passwordContainer}>
                        <Header 
                        title='Change Password' 
                        style={styles.passwordBackground}
                        titleStyle={styles.passwordTitle}
                        />
                        <View style={styles.inputContainer}>
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={{marginBottom: spacing.xs_pct}}
                            />
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={{marginBottom: spacing.xs_pct}}
                            />
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={{marginBottom: spacing.xs_pct}}
                            />
                        </View>
                        <CustomButton title='Save' style={styles.saveBtn}/>
                    </View>
                    <CustomLink 
                    text='Logout' 
                    icon='log-out-outline' 
                    style={styles.logoutContainer}
                    textStyle={styles.logoutTxt}
                    iconSize={layout.icon.lg}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    safeAreaTop: {
        backgroundColor: colors.primary,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: spacing.xxl,
    },
    pfpContianer: {
        alignItems: 'center',
        marginTop: spacing.sm_pct
    },
    changeBtn: {
        color: colors.darkText
    },
    changeBtnContainer: {
        alignSelf: 'center',
        paddingTop: spacing.none,
        marginBottom: spacing.sm_pct
    },
    inputContainer: {
        paddingHorizontal: spacing.xxl,
    },
    passwordBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: borders.width.none,
        alignItems: 'flex-start',
    },
    passwordTitle: {
        color: colors.lightText
    },
    passwordContainer: {
        marginTop: spacing.lg_pct,
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        width: layout.width.xl,
        height: 'auto',
        borderRadius: borders.radius.lg_pct
    },
    saveBtn: {
        backgroundColor: colors.primary,
        width: layout.width.lg,
        padding: spacing.lg_pct,
        borderRadius: layout.borderRadius.xxl,
        shadowRadius: shadows.radius.md,
        alignSelf: 'center',
        marginBottom: spacing.lg_pct,
        marginTop: spacing.lg_pct,
    },
    logoutContainer: {
        justifyContent: 'center',
        width: layout.width.full,
        marginTop: spacing.xxl,
    },
    logoutTxt: {
        color: colors.gray[600],
        fontWeight: 'bold',
        fontSize: typography.fontSize.lg
    }
})