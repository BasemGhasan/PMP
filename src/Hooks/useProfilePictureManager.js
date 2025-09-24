import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { uploadProfilePicture, deleteProfilePicture } from '../services/usersService';

/**
 * A custom hook to manage profile picture uploading, picking, and removal.
 * @param {string} userId - The ID of the user whose profile picture is being managed.
 * @returns {{
 *  handleImagePick: (onSuccess?: () => void) => Promise<void>,
 *  handleRemovePicture: (onSuccess?: () => void) => Promise<void>,
 *  isPictureLoading: boolean
 * }}
 */
export const useProfilePictureManager = (userId) => {
    const [isPictureLoading, setPictureLoading] = useState(false);

    const handleImagePick = async (onSuccess) => {
        if (!userId) {
            console.error("User ID is required to pick an image.");
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setPictureLoading(true);
            try {
                const manipResult = await manipulateAsync(
                    result.assets[0].uri,
                    [{ resize: { width: 512, height: 512 } }],
                    { compress: 0.7, format: SaveFormat.JPEG, base64: true }
                );
                await uploadProfilePicture(userId, manipResult.base64);
                if (onSuccess) onSuccess();
            } catch (error) {
                console.error("Error uploading image: ", error);
            } finally {
                setPictureLoading(false);
            }
        }
    };

    const handleRemovePicture = async (onSuccess) => {
        if (!userId) {
            console.error("User ID is required to remove an image.");
            return;
        }
        setPictureLoading(true);
        try {
            await deleteProfilePicture(userId);
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error("Error removing image: ", error);
        } finally {
            setPictureLoading(false);
        }
    };

    return { handleImagePick, handleRemovePicture, isPictureLoading };
};
