// Centralized styles imports - single source of truth for all styling systems
// This eliminates scattered style imports and makes style refactoring easier

// MAIN STYLE SYSTEMS
export { commonStyles } from '../styles/commonStyles';
export { componentStyles } from '../styles/componentStyles';
export { screenStyles, commonPatterns } from '../styles/screenStyles';

// THEME TOKENS
export { 
    colors, 
    spacing, 
    layout, 
    typography, 
    shadows, 
    borders 
} from '../theme/index.js';
