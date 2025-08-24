import * as React from 'react';
import {
    View,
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
import { colors, layout, spacing } from '../../theme/index.js';
import { globalStyles, commonStyles, screenStyles } from '../../styles/index.js';

import { Ionicons } from "@expo/vector-icons";

export default function EditProfileScreen() {
    return (
        <View style={screenStyles.editProfileContainer}>
            <StatusBar
                barStyle="light-content"
            />
            <SafeAreaView style={screenStyles.safeAreaTop} />
            <CustomAppbar
                title="Manage Profile"
                backIcon="chevron-back-outline"
            />
            <KeyboardAvoidingView
                style={screenStyles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={screenStyles.editProfileScrollContainer}
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={screenStyles.pfpContainer}>
                        <Ionicons
                            name={'person-circle-outline'}
                            size={layout.icon.profile}
                            color={'black'}
                        />
                    </View>
                    <CustomLink
                        text='Change'
                        textStyle={screenStyles.changeBtn}
                        style={screenStyles.changeBtnContainer}
                    />
                    <View style={screenStyles.editProfileInputContainer}>
                        <CustomInput
                            label='Full Name'
                        />
                        <CustomInput
                            label='Email Address'
                        />
                    </View>
                    <View style={screenStyles.passwordContainer}>
                        <Header 
                        title='Change Password' 
                        style={screenStyles.passwordBackground}
                        titleStyle={screenStyles.passwordTitle}
                        />
                        <View style={screenStyles.editProfilePasswordInputContainer}>
                            <CustomInput
                                label='Current Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter Current Password'
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                            <CustomInput
                                label='New Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Enter New Password'
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                            <CustomInput
                                label='Confirm Password'
                                labelStyle={{color: colors.lightText}}
                                placeholder='Confirm New Password'
                                showPasswordToggle={true}
                                style={screenStyles.editProfileInput}
                            />
                        </View>
                        <CustomButton title='Save' style={screenStyles.saveBtn}/>
                    </View>
                    <CustomLink 
                    text='Logout' 
                    icon='log-out-outline' 
                    style={screenStyles.logoutContainer}
                    textStyle={screenStyles.logoutTxt}
                    iconSize={layout.icon.lg}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}