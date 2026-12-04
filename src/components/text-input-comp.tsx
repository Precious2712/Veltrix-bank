
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    type TextInputProps
} from 'react-native';

import { useState, type ComponentRef, type Ref } from 'react';
import { makeStyles } from './data/admin-auth.styles';
import { Palette } from './data/auth';


type RowProps = {
    label: string;
    value: string;
    c: Palette;
    strong?: boolean;
};

type TextInputRef = ComponentRef<typeof TextInput>;

export type FieldProps = Omit<
    TextInputProps,
    'style' | 'secureTextEntry'
> & {
    label: string;
    error?: string;
    secure?: boolean;
    colors: Palette;
    styles: ReturnType<typeof makeStyles>;
    inputRef?: Ref<TextInputRef>;
};


export function Field({
    label,
    error,
    secure,
    colors,
    styles,
    inputRef,
    ...props
}: FieldProps) {
    const [focused, setFocused] = useState(false);
    const [hidden, setHidden] = useState(Boolean(secure));

    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>

            <View
                style={[
                    styles.inputWrap,
                    focused && { borderColor: colors.brand },
                    Boolean(error) && { borderColor: colors.danger },
                ]}
            >
                <TextInput
                    ref={inputRef}
                    style={styles.input}
                    placeholderTextColor={colors.muted}
                    secureTextEntry={secure ? hidden : false}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    autoCapitalize="none"
                    autoCorrect={false}
                    {...props}
                />

                {secure && (
                    <TouchableOpacity
                        onPress={() => setHidden((current) => !current)}
                        hitSlop={{
                            top: 10,
                            bottom: 10,
                            left: 10,
                            right: 10,
                        }}
                    >
                        <Text style={styles.eye}>
                            {hidden ? 'Show' : 'Hide'}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            {Boolean(error) && (
                <Text style={styles.error}>{error}</Text>
            )}
        </View>
    );
}



export function Row({
    label,
    value,
    c,
    strong,
}: RowProps) {
    return (
        <View style={s.row}>
            <Text style={{ color: c.muted, fontSize: 14 }}>
                {label}
            </Text>

            <Text
                style={{
                    color: c.text,
                    fontSize: strong ? 17 : 15,
                    fontWeight: strong ? '700' : '600',
                }}
            >
                {value}
            </Text>
        </View>
    );
}



const s = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
    },
})