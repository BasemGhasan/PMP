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
import { colors } from '../../theme';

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
                            size={100}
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
                                style={{marginBottom: '2%'}}
                            />
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={{marginBottom: '2%'}}
                            />
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={{marginBottom: '2%'}}
                            />
                        </View>
                        <CustomButton title='Save' style={styles.saveBtn}/>
                    </View>
                    <CustomLink 
                    text='Logout' 
                    icon='log-out-outline' 
                    style={styles.logoutContainer}
                    textStyle={styles.logoutTxt}
                    iconSize={28}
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
        paddingBottom: 20,
    },
    pfpContianer: {
        alignItems: 'center',
        marginTop: '3%'
    },
    changeBtn: {
        color: colors.darkText
    },
    changeBtnContainer: {
        alignSelf: 'center',
        paddingTop: 0,
        marginBottom: '3%'
    },
    inputContainer: {
        paddingHorizontal: 20,
    },
    passwordBackground: {
        backgroundColor: 'transparent',
        borderBottomWidth: 0,
        alignItems: 'flex-start',
    },
    passwordTitle: {
        color: colors.lightText
    },
    passwordContainer: {
        marginTop: '5%',
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        width: '95%',
        height: 'auto',
        borderRadius: '5%'
    },
    saveBtn: {
        backgroundColor: colors.primary,
        width: '80%',
        padding: '5%',
        borderRadius: '10%',
        shadowRadius: 5,
        alignSelf: 'center',
        marginBottom: '5%',
        marginTop: '5%',
    },
    logoutContainer: {
        justifyContent: 'center',
        width: '100%',
        marginTop: 20,
    },
    logoutTxt: {
        color: colors.gray[600],
        fontWeight: 'bold',
        fontSize: 18
    }
})