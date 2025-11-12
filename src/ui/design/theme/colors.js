// Design Tokens - Color Palette

export const colors = {
    // Primary Colors
    primary: '#1E3A5F',        // For headers, navbars, and key accents
    secondary: '#2C5E99',      // Buttons, highlights, and bottom navigation bars

    // Background Colors
    background: '#DCE6F2',     // Page background
    surface: '#F4F6F8',       // Cards, containers

    // Text Colors
    darkText: '#000000',       // Text with light background
    lightText: '#FFFFFF',      // Text with dark background
    textPrimary: '#000000',    // Primary text color (alias for darkText)
    textSecondary: '#6C757D',  // Secondary text color (gray.500)

    // Semantic Colors
    success: '#28A745',        
    warning: '#FFC107',        
    error: '#DC3545',          
    info: '#17A2B8',          

    // Neutral Colors
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    gray: {
        50: '#F8F9FA',
        100: '#E9ECEF',
        200: '#DEE2E6',
        300: '#CED4DA',
        400: '#ADB5BD',
        500: '#6C757D',
        600: '#495057',
        700: '#343A40',
        800: '#212529',
    },

    // Shadow Colors
    shadow: {
        light: '#0000001A',   // 10% opacity black
        medium: '#00000033',  // 20% opacity black
        dark: '#0000004D',    // 30% opacity black
    },

    // Overlay Colors
    overlay: {
        background: 'rgba(0, 0, 0, 0.5)',      // Modal backdrop
        surface: '#DCE6F2',                     // Overlay content background
        closeIconBg: 'rgba(255, 255, 255, 0.1)' // Close icon background
    },

    // Chart Colors
    chartColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    positive: '#28A745', // Green for positive values
    negative: '#DC3545', // Red for negative values
};

// Export individual color groups
export const primaryColors = {
    primary: colors.primary,
    secondary: colors.secondary
};

export const backgroundColors = {
    background: colors.background,
    surface: colors.surface
};

export const textColors = {
    dark: colors.darkText,
    light: colors.lightText
};

// Default export
export default colors;
