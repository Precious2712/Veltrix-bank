
import { Colors } from '@/constants/theme';

export type AuthResponse = {
    message: string;
    admin: {
        id: string;
        email: string;
    };
};


export type Palette = {
    bg: string;
    card: string;
    text: string;
    muted: string;
    line: string;
    input: string;
    brand: string;
    danger: string;
    ok: string;
    warn: string;
    lime: string;
    tint: string;
    border: string;
    chip: string;
    success: string;
};


export function getPalette(isDark: boolean): Palette {
    const theme = isDark ? Colors.dark : Colors.light;

    return {
        bg: theme.background,
        card: theme.backgroundElement,
        text: theme.text,
        muted: theme.textSecondary,
        line: theme.backgroundSelected,
        input: theme.background,
        brand: isDark ? '#9C96FF' : '#4A3DE0',
        danger: isDark ? '#FF6B7F' : '#E5384F',
        ok: isDark ? '#3DDC97' : '#12A36B',
        warn: '#F59E0B',
        lime: '#84CC16',
        tint: theme.background,
        border: theme.background,
        chip: theme.backgroundSelected,
        success: '#16A34A',
    };
}


export const strengthLabels = [
    'Too weak',
    'Could be stronger',
    'Good',
    'Strong',
];