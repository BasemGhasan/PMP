// Sizing System for PMP Project
// Industry-standard sizing tokens based on actual values used in codebase

export const spacing = {
    // Standard T-shirt sizing (pixel values)
    none: 0,
    xxs: 4,          // marginTop: 4
    xs: 5,           // marginVertical: 5, marginBottom: 5
    sm: 8,           // marginVertical: 8, padding: 8, marginLeft: 8
    md: 10,          // paddingHorizontal: 10
    lg: 12,          // paddingVertical: 12, right: 12
    xl: 15,          // padding: 15
    xxl: 20,         // paddingHorizontal: 20, paddingBottom: 20, marginTop: 20
    logo: 26,
    xxxl: 35,        // marginLeft: 35
    large: 40,       // marginTop: 40
    xxxxl: 50,       // paddingRight: 50
    header: 70,      // paddingTop: 70 (specific semantic name)

    // Percentage values with standard naming
    xs_pct: "2%",    // paddingHorizontal: "2%", marginBottom: "2%"
    sm_pct: "3%",    // marginTop: "3%", marginBottom: "3%"
    md_pct: "4%",    // padding: "4%"
    lg_pct: "5%",    // padding: "5%", marginTop: "5%", marginBottom: "5%"
    xl_pct: "7%",    // marginTop: "7%"
    xxl_pct: "8%",   // marginTop: "8%"
    xxxl_pct: "15%", // marginTop: "15%"
    logo_pct: "20%",
    xxxxl_pct: "25%", // marginBottom: "25%"
    mega_pct: "40%", // marginTop: "40%"
};

export const layout = {
    width: {
        full: "100%",     // width: "100%"
        form: "80%",      // Common form width
        xl: "95%",        // width: "95%"
        lg: "90%",        // width: "80%"
        avatar: 80,       // width: 80 (logo/avatar size)
        half: "50%",
        chartsNavi: "47%",
        miniCard: 160,
    },

    height: {
        auto: "auto",     // height: "auto"
        xs: "8%",         // height: "8%" (appbar)
        lg: "35%",        // height: "35%" (image container)
        onboarding: "35%", // height: "35%" (onboarding image)
        image: 300,       // height: 300 (fixed image height)
        avatar: 80,       // height: 80 (logo/avatar size)
        header: "8%",     // height: "8%" (header/appbar)
        list: 700,
        search: 45,
        chart: 300,
    },

    // Border radius values
    borderRadius: {
        sm: 4,
        md: 8,
        lg: 12,
        xl: 16,
        xxl: "10%",       // Percentage border radius
        lg_pct: "5%",     // 5% border radius for containers
        round: 50,        // Circular
    },

    // Icon sizes
    icon: {
        xs: 16,           // Small icons (CustomLink default)
        sm: 20,           // Medium-small icons (CustomCard default)
        md: 24,           // Medium icons (CustomInput eye icon)
        lg: 28,           // Large icons (notification, logout)
        xl: 30,           // Extra large icons (back button)
        xxl: 40,          // Extra extra large icons (profile icon)
        xxxl: 80,         // Logo size
        profile: 100,     // Large profile icon
    },

    minWidth: {
        button: 120,      // minWidth: 120
        dropdown: 250,    // minWidth: 250 (for dropdown modal)
    }
};

export const typography = {
    fontSize: {
        sm: 14,           // fontSize: 14 (subtitle text)
        base: 16,         // fontSize: 16 (standard body text)
        lg: 18,           // fontSize: 18 (labels, emphasis)
        xl: 26,           // fontSize: 26 (section headers)
        xxl: 32,          // fontSize: 32 (page titles)
        xxxl: 40,         // fontSize: 40 (hero/display text)
    },

    // Alias for fontSize for backward compatibility
    size: {
        sm: 14,
        md: 16,
        lg: 18,
        xl: 26,
        xxl: 32,
        xxxl: 40,
    },

    weight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        heavy: '800',
    },

    lineHeight: {
        sm: 20,
        md: 24,
        lg: 28,
        xl: 32,
        base: 23,         // lineHeight: 23
        relaxed: 28,      // Relaxed line height
    },
};

export const borders = {
    width: {
        none: 0,          // borderBottomWidth: 0
        base: 1,          // borderWidth: 1
    },

    radius: {
        sm: 6,            // borderRadius: 6
        md: 8,            // borderRadius: 8
        lg_pct: "5%",     // borderRadius: "5%"
        xl_pct: "10%",    // borderRadius: "10%"
    }
};

export const shadows = {
    radius: {
        sm: 2,            // shadowRadius: 2
        md: 5,            // shadowRadius: 5
        lg: 10,           // textShadowRadius: 10
    },

    offset: {
        sm: { width: 0, height: 2 },  // textShadowOffset
        md: { width: 0, height: 4 },  // shadowOffset
    },

    opacity: {
        light: 0.1,       // shadowOpacity: 0.1 (subtle shadows)
        medium: 0.15,     // shadowOpacity: 0.15 (standard shadows)
        dark: 0.25,       // shadowOpacity: 0.25 (prominent shadows)
    }
};

export const opacity = {
    active: 0.7,
    active_strong: 0.8,
};
