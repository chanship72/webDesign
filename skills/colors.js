// POSCO Official Color System
// Based on POSCO Brand Guidelines

export const POSCO_COLORS = {
    // Main Color
    POSCO_BLUE: {
        name: 'POSCO BLUE',
        pantone: '302C',
        cmyk: { c: 100, m: 35, y: 0, k: 40 },
        rgb: { r: 5, g: 80, b: 125 },
        hex: '#05507D'
    },

    // Sub Colors
    POSCO_LIGHT_BLUE: {
        name: 'POSCO LIGHT BLUE',
        pantone: '299C',
        cmyk: { c: 85, m: 10, y: 0, k: 0 },
        rgb: { r: 0, g: 165, b: 229 },
        hex: '#00A5E5'
    },

    POSCO_DARK_GRAY: {
        name: 'POSCO DARK GRAY',
        pantone: 'Cool Gray 11C',
        cmyk: { c: 8, m: 0, y: 5, k: 82 },
        rgb: { r: 75, g: 81, b: 81 },
        hex: '#4B5151'
    },

    POSCO_LIGHT_GRAY: {
        name: 'POSCO LIGHT GRAY',
        pantone: 'Cool Gray 4C',
        cmyk: { c: 0, m: 0, y: 3, k: 30 },
        rgb: { r: 189, g: 189, b: 186 },
        hex: '#BDBDBA'
    }
};

// CSS Variables Export
export const CSS_VARIABLES = `
:root {
    --posco-blue: #05507D;
    --posco-light-blue: #00A5E5;
    --posco-dark-gray: #4B5151;
    --posco-light-gray: #BDBDBA;
}
`;

export default POSCO_COLORS;
