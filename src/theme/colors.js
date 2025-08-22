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

    // Semantic Colors
    success: '#28A745',        
    warning: '#FFC107',        
    error: '#DC3545',          
    info: '#17A2B8',          

    // Neutral Colors
    white: '#FFFFFF',
    black: '#000000',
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
    }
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
