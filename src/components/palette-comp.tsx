

import type { ProfileValues } from '@/components/data/type';

type ThemeColors = {
    tint?: string;
    background?: string;
    text?: string;
};

type ScreenColors = {
    bg: string;
    text: string;
    muted: string;
    placeholder: string;
    surface: string;
    border: string;
    accent: string;
    onAccent: string;
    danger: string;
};

export const INITIAL_VALUES: ProfileValues = {
    firstname: '',
    lastname: '',
    middlename: '',
    country: '',
    state: '',
    occupation: '',
    address: '',
};



export function palette(
    theme: ThemeColors,
    scheme: 'light' | 'dark',
): ScreenColors {
    const dark = scheme === 'dark';

    const accent = theme.tint ?? '#4F46E5';

    return {
        bg: theme.background ?? (dark ? '#0E0F13' : '#FFFFFF'),
        text: theme.text ?? (dark ? '#F4F5F7' : '#12131A'),
        muted: dark
            ? 'rgba(255,255,255,0.55)'
            : 'rgba(18,19,26,0.55)',
        placeholder: dark
            ? 'rgba(255,255,255,0.28)'
            : 'rgba(18,19,26,0.28)',
        surface: dark
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(18,19,26,0.045)',
        border: dark
            ? 'rgba(255,255,255,0.12)'
            : 'rgba(18,19,26,0.1)',
        accent,
        onAccent: dark ? '#0E0F13' : '#FFFFFF',
        danger: dark ? '#FF8A80' : '#D92D20',
    };
}