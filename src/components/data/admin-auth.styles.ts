

import { Platform, StyleSheet } from 'react-native';
import { Palette } from './auth';


export const makeStyles = (c: Palette) =>
    StyleSheet.create({
        flex: {
            flex: 1,
        },

        safe: {
            flex: 1,
            backgroundColor: c.bg,
        },

        scroll: {
            flexGrow: 1,
            justifyContent: 'center',
            padding: 20,
        },

        brandRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
        },

        logo: {
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: c.brand,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 10,
        },

        logoMark: {
            color: '#FFFFFF',
            fontSize: 18,
        },

        brandName: {
            color: c.text,
            fontSize: 19,
            fontWeight: '700',
        },

        card: {
            backgroundColor: c.card,
            borderRadius: 24,
            padding: 24,
            borderWidth: 1,
            borderColor: c.line,
            shadowColor: '#2A1D9E',
            shadowOpacity: 0.12,
            shadowRadius: 24,
            shadowOffset: {
                width: 0,
                height: 12,
            },
            elevation: 6,
        },

        title: {
            color: c.text,
            fontSize: 24,
            fontWeight: '700',
            marginBottom: 6,
        },

        sub: {
            color: c.muted,
            fontSize: 15,
            marginBottom: 22,
        },

        tabs: {
            flexDirection: 'row',
            backgroundColor: c.input,
            borderWidth: 1,
            borderColor: c.line,
            borderRadius: 12,
            padding: 4,
            marginBottom: 22,
        },

        tab: {
            flex: 1,
            paddingVertical: 10,
            borderRadius: 9,
            alignItems: 'center',
        },

        tabOn: {
            backgroundColor: c.card,
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 6,
            shadowOffset: {
                width: 0,
                height: 2,
            },
            elevation: 2,
        },

        tabText: {
            color: c.muted,
            fontWeight: '600',
            fontSize: 14,
        },

        tabTextOn: {
            color: c.text,
        },

        banner: {
            backgroundColor: c.danger + '1F',
            borderColor: c.danger + '55',
            borderWidth: 1,
            borderRadius: 10,
            padding: 12,
            marginBottom: 16,
        },

        bannerText: {
            color: c.danger,
            fontSize: 13.5,
        },

        field: {
            marginBottom: 16,
        },

        label: {
            color: c.text,
            fontSize: 13,
            fontWeight: '600',
            marginBottom: 7,
        },

        inputWrap: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: c.input,
            borderWidth: 1.5,
            borderColor: c.line,
            borderRadius: 12,
            paddingHorizontal: 14,
        },

        input: {
            flex: 1,
            color: c.text,
            fontSize: 15,
            paddingVertical: Platform.OS === 'ios' ? 14 : 11,
        },

        eye: {
            color: c.muted,
            fontSize: 13,
            fontWeight: '600',
            marginLeft: 8,
        },

        error: {
            color: c.danger,
            fontSize: 12.5,
            marginTop: 6,
        },

        strengthBox: {
            marginTop: -4,
            marginBottom: 16,
        },

        meter: {
            flexDirection: 'row',
        },

        bar: {
            flex: 1,
            height: 4,
            borderRadius: 4,
            marginRight: 5,
        },

        hint: {
            color: c.muted,
            fontSize: 12.5,
            marginTop: 8,
        },

        button: {
            backgroundColor: c.brand,
            borderRadius: 12,
            paddingVertical: 15,
            alignItems: 'center',
            marginTop: 6,
            shadowColor: c.brand,
            shadowOpacity: 0.35,
            shadowRadius: 14,
            shadowOffset: {
                width: 0,
                height: 8,
            },
            elevation: 5,
        },

        buttonText: {
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '700',
        },

        altRow: {
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 20,
        },

        altText: {
            color: c.muted,
            fontSize: 14,
        },

        altLink: {
            color: c.brand,
            fontSize: 14,
            fontWeight: '600',
        },
    });