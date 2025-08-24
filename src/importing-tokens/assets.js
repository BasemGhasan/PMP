// Centralized asset imports - single source of truth for all image/media assets
// This eliminates scattered require() calls and makes asset management easier

export const ASSETS = {
    // LOGO ASSETS
    logoPlaceholder: require('../../assets/logoPlaceholder.png'),
    
    // SCREEN IMAGES
    onboardingImage: require('../../assets/Onboarding-img.png'),
    forgotPasswordImage: require('../../assets/ForgotPassword-img.png'),
    
    // ICONS - Add any future icon assets here
    // icon: require('../../assets/icon.png'),
    
    // OTHER ASSETS - Add any other media files here
    // background: require('../../assets/background.png'),
};

// Export individual assets for direct importing
export const {
    logoPlaceholder,
    onboardingImage,
    forgotPasswordImage,
} = ASSETS;
