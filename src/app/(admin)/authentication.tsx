import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';

import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    useColorScheme,
    View,
    type TextInputProps
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import type { ComponentRef, Ref } from 'react';

import axios from 'axios';

import { makeStyles } from '@/components/data/admin-auth.styles';
import { AuthResponse, getPalette, Palette, strengthLabels } from '@/components/data/auth';
import { Field } from '@/components/text-input-comp';
import { api } from '@/services/api';

type AuthMode = 'login' | 'signup';

type FormErrors = {
    email?: string;
    password?: string;
};


type AuthScreenProps = {
    onSuccess?: (result: AuthResponse, mode: AuthMode) => void;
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


async function loginRequest(
    email: string,
    password: string,
): Promise<AuthResponse> {
    try {
        const response = await api.post<AuthResponse>(
            '/admin/login',
            {
                email,
                password,
            },
        );

        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
            const message = error.response?.data?.message;

            throw new Error(
                Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Login failed. Please try again.',
            );
        }

        throw new Error('Something went wrong. Please try again.');
    }
}

async function signupRequest(
    email: string,
    password: string,
): Promise<AuthResponse> {
    try {
        const response = await api.post<AuthResponse>(
            '/admin/signup',
            {
                email,
                password,
            },
        );

        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
            const message = error.response?.data?.message;

            throw new Error(
                Array.isArray(message)
                    ? message.join(', ')
                    : message || 'Signup failed. Please try again.',
            );
        }

        throw new Error('Something went wrong. Please try again.');
    }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function passwordScore(password: string): number {
    let score = 0;

    if (password.length >= 8) score++;

    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score++;
    }

    if (/\d/.test(password)) score++;

    if (/[^A-Za-z0-9]/.test(password) || password.length >= 14) {
        score++;
    }

    return score;
}


export default function AuthScreen({
    onSuccess,
}: AuthScreenProps) {
    const scheme = useColorScheme();
    const isDark = scheme === 'dark';

    const colors = useMemo(
        () => getPalette(isDark),
        [isDark],
    );

    const styles = useMemo(
        () => makeStyles(colors),
        [colors],
    );

    const [mode, setMode] = useState<AuthMode>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [banner, setBanner] = useState('');
    const [loading, setLoading] = useState(false);

    const passwordRef = useRef<TextInputRef | null>(null);

    const isSignup = mode === 'signup';
    const score = passwordScore(password);

    const barColors = [
        colors.danger,
        colors.warn,
        colors.lime,
        colors.ok,
    ];

    const switchMode = (next: AuthMode) => {
        if (next === mode || loading) return;

        setMode(next);
        setErrors({});
        setBanner('');
        setPassword('');
    };

    const validate = (): boolean => {
        const formErrors: FormErrors = {};

        if (!EMAIL_RE.test(email.trim())) {
            formErrors.email = 'Enter a valid email address.';
        }

        if (!password) {
            formErrors.password = 'Enter your password.';
        } else if (
            isSignup &&
            (password.length < 8 || score < 2)
        ) {
            formErrors.password =
                'Use at least 8 characters, mixing letters and numbers.';
        }

        setErrors(formErrors);

        return Object.keys(formErrors).length === 0;
    };

    const submit = async () => {
        if (loading) return;

        setBanner('');

        if (!validate()) return;

        setLoading(true);

        try {
            const normalizedEmail = email.trim().toLowerCase();

            if (mode === 'login') {
                const result = await loginRequest(
                    normalizedEmail,
                    password,
                );

                setPassword('');

                onSuccess?.(result, 'login');

                router.replace('/fund-wallet');
            } else {
                const result = await signupRequest(
                    normalizedEmail,
                    password,
                );

                setPassword('');

                onSuccess?.(result, 'signup');

                setBanner('Account created successfully. You can now log in.');
                setMode('login');
            }
        } catch (error: unknown) {
            setBanner(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong. Try again.',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safe} edges={['bottom']}>
            <StatusBar
                barStyle={isDark ? 'light-content' : 'dark-content'}
            />

            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    <View style={styles.brandRow}>
                        <View style={styles.logo}>
                            <Text style={styles.logoMark}>◆</Text>
                        </View>

                        <Text style={styles.brandName}>
                            Admin Portal
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.title}>
                            {isSignup ? 'Create your account' : 'Welcome back'}
                        </Text>

                        <Text style={styles.sub}>
                            {isSignup
                                ? 'Sign up with your email and a strong password.'
                                : 'Sign in to your admin account.'}
                        </Text>

                        <View style={styles.tabs}>
                            {(['login', 'signup'] as const).map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[
                                        styles.tab,
                                        mode === item && styles.tabOn,
                                    ]}
                                    onPress={() => switchMode(item)}
                                    activeOpacity={0.8}
                                    disabled={loading}
                                >
                                    <Text
                                        style={[
                                            styles.tabText,
                                            mode === item && styles.tabTextOn,
                                        ]}
                                    >
                                        {item === 'login' ? 'Log in' : 'Sign up'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {Boolean(banner) && (
                            <View style={styles.banner}>
                                <Text style={styles.bannerText}>
                                    {banner}
                                </Text>
                            </View>
                        )}


                        <Field
                            label="Email address"
                            colors={colors}
                            styles={styles}
                            value={email}
                            onChangeText={setEmail}
                            error={errors.email}
                            placeholder="you@company.com"
                            keyboardType="email-address"
                            autoComplete="email"
                            textContentType="emailAddress"
                            returnKeyType="next"
                            onSubmitEditing={() => passwordRef.current?.focus()}
                        />

                        <Field
                            inputRef={passwordRef}
                            label="Password"
                            colors={colors}
                            styles={styles}
                            secure
                            value={password}
                            onChangeText={setPassword}
                            error={errors.password}
                            placeholder={
                                isSignup
                                    ? 'Create a password'
                                    : 'Enter your password'
                            }
                            autoComplete={
                                isSignup ? 'password-new' : 'password'
                            }
                            textContentType={
                                isSignup ? 'newPassword' : 'password'
                            }
                            returnKeyType="go"
                            onSubmitEditing={submit}
                        />

                        {isSignup && (
                            <View style={styles.strengthBox}>
                                <View style={styles.meter}>
                                    {[0, 1, 2, 3].map((item) => (
                                        <View
                                            key={item}
                                            style={[
                                                styles.bar,
                                                {
                                                    backgroundColor:
                                                        item < score
                                                            ? barColors[score - 1]
                                                            : colors.line,
                                                },
                                            ]}
                                        />
                                    ))}
                                </View>

                                <Text style={styles.hint}>
                                    {password
                                        ? strengthLabels[Math.max(score - 1, 0)]
                                        : 'Use 8+ characters with letters, numbers and a symbol.'}
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity
                            style={[
                                styles.button,
                                loading && { opacity: 0.7 },
                            ]}
                            onPress={submit}
                            disabled={loading}
                            activeOpacity={0.85}
                        >
                            {loading ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.buttonText}>
                                    {isSignup ? 'Create account' : 'Log in'}
                                </Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.altRow}>
                            <Text style={styles.altText}>
                                {isSignup
                                    ? 'Already have an account? '
                                    : 'Don’t have an account? '}
                            </Text>

                            <TouchableOpacity
                                onPress={() =>
                                    switchMode(isSignup ? 'login' : 'signup')
                                }
                                disabled={loading}
                            >
                                <Text style={styles.altLink}>
                                    {isSignup ? 'Log in' : 'Sign up'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
