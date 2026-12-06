import { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    ActivityIndicator,
    Animated,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    RefreshControl,
    ScrollView,
    Text,
    TextInput,
    useColorScheme,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { getPalette } from '@/components/data/auth';
import { styles } from '@/components/data/fund-wallet.styles';
import { useAuth } from '@/useContext/useContext';

const QUICK_AMOUNTS = [1000, 5000, 10000, 25000];

const MIN_AMOUNT = 100;
const MAX_AMOUNT = 1_000_000;

function formatCurrency(value: number): string {
    return `₦${value.toLocaleString('en-NG', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export default function FundWalletScreen() {
    const scheme = useColorScheme() ?? 'light';
    const dark = scheme === 'dark';
    const c = getPalette(dark);

    const {
        wallet,
        fundWallet,
        refreshWallet,
        isRefreshingWallet,
    } = useAuth();

    const [raw, setRaw] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [done, setDone] = useState<{
        amount: number;
    } | null>(null);

    const successAnim = useRef(new Animated.Value(0)).current;


    const amount = Number(raw.replace(/,/g, ''));

    const balance = wallet?.balance ?? 0;
    const totalFunded = wallet?.totalFunded ?? 0;

    const isValidAmount =
        Number.isFinite(amount) &&
        amount >= MIN_AMOUNT &&
        amount <= MAX_AMOUNT;


    function handleAmountChange(value: string) {
        const cleaned = value.replace(/[^0-9]/g, '');

        setRaw(cleaned);
        setError('');
        setDone(null);
    }

    function selectQuickAmount(value: number) {
        setRaw(String(value));
        setError('');
        setDone(null);
    }

    useEffect(() => {
        refreshWallet().catch((err: unknown) => {
            console.error('Wallet refresh failed:', err);
        });
    }, [refreshWallet]);

    async function handleFundWallet() {
        setError('');
        setDone(null);

        if (!raw.trim()) {
            setError('Please enter an amount.');
            return;
        }

        if (!Number.isFinite(amount)) {
            setError('Please enter a valid amount.');
            return;
        }

        if (amount < MIN_AMOUNT) {
            setError(`Minimum funding amount is ${formatCurrency(MIN_AMOUNT)}.`);
            return;
        }

        if (amount > MAX_AMOUNT) {
            setError(`Maximum funding amount is ${formatCurrency(MAX_AMOUNT)}.`);
            return;
        }

        try {
            setIsLoading(true);

            await fundWallet(amount);

            setDone({ amount });
            setRaw('');

            successAnim.setValue(0);

            Animated.spring(successAnim, {
                toValue: 1,
                useNativeDriver: true,
                friction: 6,
            }).start();
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Could not fund wallet. Please try again.',
            );
        } finally {
            setIsLoading(false);
        }
    }

    const successScale = successAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.7, 1],
    });

    const successOpacity = successAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
    });

    return (
        <SafeAreaView style ={styles.bod} edges={['bottom']}>
            <KeyboardAvoidingView
                style={[styles.screen, { backgroundColor: c.bg }]}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={isRefreshingWallet}
                            onRefresh={refreshWallet}
                            tintColor={c.brand}
                            colors={[c.brand]}
                        />
                    }
                >

                    <View style={styles.header}>
                        <View style={styles.headerIcon}>
                            <Ionicons
                                name="wallet-outline"
                                size={25}
                                color={c.brand}
                            />
                        </View>

                        <View style={styles.headerText}>
                            <Text style={[styles.title, { color: c.text }]}>
                                Fund Wallet
                            </Text>

                            <Text style={[styles.subtitle, { color: c.muted }]}>
                                Add funds to your merchant wallet.
                            </Text>
                        </View>
                    </View>

                    <View
                        style={[
                            styles.balanceCard,
                            {
                                backgroundColor: c.brand,
                            },
                        ]}
                    >
                        <View style={styles.balanceTop}>
                            <View>
                                <Text style={styles.balanceLabel}>
                                    Available Balance
                                </Text>

                                <Text style={styles.balanceAmount}>
                                    {formatCurrency(balance)}
                                </Text>
                            </View>

                            <View style={styles.balanceIcon}>
                                <Ionicons
                                    name="wallet"
                                    size={26}
                                    color="#FFFFFF"
                                />
                            </View>
                        </View>

                        <View style={styles.balanceDivider} />

                        <View style={styles.balanceBottom}>
                            <View>
                                <Text style={styles.balanceSmallLabel}>
                                    Total Funded
                                </Text>

                                <Text style={styles.balanceSmallAmount}>
                                    {formatCurrency(totalFunded)}
                                </Text>
                            </View>

                            <View style={styles.balanceStatus}>
                                <View style={styles.statusDot} />

                                <Text style={styles.statusText}>
                                    Active
                                </Text>
                            </View>
                        </View>
                    </View>


                    {done && (
                        <Animated.View
                            style={[
                                styles.successCard,
                                {
                                    backgroundColor: dark
                                        ? '#123B2D'
                                        : '#E9F9F0',
                                    opacity: successOpacity,
                                    transform: [{ scale: successScale }],
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.successIcon,
                                    {
                                        backgroundColor: dark
                                            ? '#1C5942'
                                            : '#D0F3DF',
                                    },
                                ]}
                            >
                                <Ionicons
                                    name="checkmark-circle"
                                    size={24}
                                    color={c.ok}
                                />
                            </View>

                            <View style={styles.successTextContainer}>
                                <Text
                                    style={[
                                        styles.successTitle,
                                        { color: c.ok },
                                    ]}
                                >
                                    Wallet funded successfully
                                </Text>

                                <Text
                                    style={[
                                        styles.successDescription,
                                        { color: c.text },
                                    ]}
                                >
                                    {formatCurrency(done.amount)} has been added
                                    to your merchant wallet.
                                </Text>
                            </View>
                        </Animated.View>
                    )}


                    <View
                        style={[
                            styles.formCard,
                            {
                                backgroundColor: c.card,
                                borderColor: c.line,
                            },
                        ]}
                    >
                        <Text style={[styles.sectionTitle, { color: c.text }]}>
                            Enter funding amount
                        </Text>

                        <Text style={[styles.inputLabel, { color: c.muted }]}>
                            Amount (NGN)
                        </Text>

                        <View
                            style={[
                                styles.amountInputContainer,
                                {
                                    backgroundColor: c.input,
                                    borderColor: error ? c.danger : c.line,
                                },
                            ]}
                        >
                            <Text style={[styles.currencySymbol, { color: c.text }]}>
                                ₦
                            </Text>

                            <TextInput
                                value={raw}
                                onChangeText={handleAmountChange}
                                placeholder="0.00"
                                placeholderTextColor={c.muted}
                                keyboardType="number-pad"
                                style={[
                                    styles.amountInput,
                                    { color: c.text },
                                ]}
                                editable={!isLoading}
                                maxLength={10}
                            />
                        </View>

                        <View style={styles.limitRow}>
                            <Text style={[styles.limitText, { color: c.muted }]}>
                                Minimum: {formatCurrency(MIN_AMOUNT)}
                            </Text>

                            <Text style={[styles.limitText, { color: c.muted }]}>
                                Maximum: {formatCurrency(MAX_AMOUNT)}
                            </Text>
                        </View>

                        <Text style={[styles.quickLabel, { color: c.muted }]}>
                            Quick amounts
                        </Text>

                        <View style={styles.quickAmounts}>
                            {QUICK_AMOUNTS.map((value) => {
                                const selected = amount === value;

                                return (
                                    <Pressable
                                        key={value}
                                        onPress={() => selectQuickAmount(value)}
                                        disabled={isLoading}
                                        style={[
                                            styles.quickAmountButton,
                                            {
                                                backgroundColor: selected
                                                    ? c.brand
                                                    : c.chip,
                                                borderColor: selected
                                                    ? c.brand
                                                    : c.line,
                                            },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.quickAmountText,
                                                {
                                                    color: selected
                                                        ? '#FFFFFF'
                                                        : c.text,
                                                },
                                            ]}
                                        >
                                            ₦{value.toLocaleString('en-NG')}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>

                        {error !== '' && (
                            <View
                                style={[
                                    styles.errorContainer,
                                    {
                                        backgroundColor: dark
                                            ? '#421E25'
                                            : '#FDECEE',
                                    },
                                ]}
                            >
                                <Ionicons
                                    name="alert-circle-outline"
                                    size={18}
                                    color={c.danger}
                                />

                                <Text
                                    style={[
                                        styles.errorText,
                                        { color: c.danger },
                                    ]}
                                >
                                    {error}
                                </Text>
                            </View>
                        )}

                        <Pressable
                            onPress={handleFundWallet}
                            disabled={isLoading || !isValidAmount}
                            style={[
                                styles.fundButton,
                                {
                                    backgroundColor: c.brand,
                                    opacity:
                                        isLoading || !isValidAmount ? 0.55 : 1,
                                },
                            ]}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <>
                                    <Ionicons
                                        name="add-circle-outline"
                                        size={20}
                                        color="#FFFFFF"
                                    />

                                    <Text style={styles.fundButtonText}>
                                        Fund Wallet
                                    </Text>
                                </>
                            )}
                        </Pressable>
                    </View>

                    <View
                        style={[
                            styles.infoCard,
                            {
                                backgroundColor: c.card,
                                borderColor: c.line,
                            },
                        ]}
                    >
                        <View style={styles.infoIcon}>
                            <Ionicons
                                name="information-circle-outline"
                                size={21}
                                color={c.brand}
                            />
                        </View>

                        <View style={styles.infoTextContainer}>
                            <Text style={[styles.infoTitle, { color: c.text }]}>
                                Wallet funding information
                            </Text>

                            <Text style={[styles.infoDescription, { color: c.muted }]}>
                                This is the mock admin funding interface. The
                                amount entered will be sent to your backend and
                                added to the merchant wallet balance.
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
