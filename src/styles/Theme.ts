export const theme = {
    colors: {
        primaryBg: '#F5F1DF',
        accent: '#7D8563',
        font: '#656B4F',
        light: '#FFF9ED', // светлый текст кнопки / заливка «точки» радио
    },
};

// hex -> "R, G, B" — чтобы строить rgba() от цветов темы
const hexToRgb = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export const rgba = (hex: string, alpha: number) =>
    `rgba(${hexToRgb(hex)}, ${alpha})`;
