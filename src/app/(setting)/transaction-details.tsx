
import { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
    useColorScheme,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import RefreshableScrollView from '@/components/RefreshableScrollView';
import { Colors } from '@/constants/theme';

import { getTransactionById } from '@/components/data/profile.service';
import type { TopUp } from '@/components/data/profile.types';

const NETWORKS: Record<string, { name: string; color: string }> = {
    MTN: { name: 'MTN', color: '#FFCC00' },
    GLO: { name: 'Glo', color: '#3FAE49' },
    AIRTEL: { name: 'Airtel', color: '#E4002B' },
    '9MOBILE': { name: '9mobile', color: '#006B3F' },
};

const naira = (amount: number) =>
    `₦${Number(amount || 0).toLocaleString('en-NG')}`;

function DetailRow({
    label,
    value,
    colors,
    last = false,
}: {
    label: string;
    value: string;
    colors: {
        text: string;
        muted: string;
        border: string;
    };
    last?: boolean;
}) {
    return (
        <View
            style={[
                styles.detailRow,
                !last && {
                    borderBottomColor: colors.border,
                    borderBottomWidth: 1,
                },
            ]}
        >
            <Text style={[styles.detailLabel, { color: colors.muted }]}>
                {label}
            </Text>

            <Text
                style={[styles.detailValue, { color: colors.text }]}
                selectable
            >
                {value}
            </Text>
        </View>
    );
}

export default function TransactionDetailsPage() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const scheme = useColorScheme();
    const base = Colors[scheme === 'dark' ? 'dark' : 'light'];

    const theme = {
        bg: base.background,
        card: base.backgroundElement,
        text: base.text,
        muted: base.textSecondary,
        border: base.backgroundSelected,
        accent: scheme === 'dark' ? '#9C96FF' : '#4A3DE0',
    };

    const [transaction, setTransaction] = useState<TopUp | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTransaction = useCallback(async () => {
        if (!id || Array.isArray(id)) {
            setError('Invalid transaction ID.');
            setLoading(false);
            return;
        }

        try {
            setError(null);

            const response = await getTransactionById(id);

            setTransaction(response.transaction);
        } catch (err) {
            console.error('Transaction details error:', err);
            setError('Unable to retrieve this transaction.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        void fetchTransaction();
    }, [fetchTransaction]);

    const handleRefresh = useCallback(async () => {
        setRefreshing(true);

        try {
            await fetchTransaction();
        } finally {
            setRefreshing(false);
        }
    }, [fetchTransaction]);

    if (loading && !transaction) {
        return (
            <View style={[styles.center, { backgroundColor: theme.bg }]}>
                <ActivityIndicator size="large" color={theme.accent} />

                <Text style={[styles.message, { color: theme.muted }]}>
                    Loading transaction...
                </Text>
            </View>
        );
    }

    if (!transaction) {
        return (
            <View style={[styles.center, { backgroundColor: theme.bg }]}>
                <Text style={[styles.errorTitle, { color: theme.text }]}>
                    Transaction unavailable
                </Text>

                <Text style={[styles.message, { color: theme.muted }]}>
                    {error ?? 'We could not find this transaction.'}
                </Text>

                <Pressable
                    onPress={() => {
                        setLoading(true);
                        void fetchTransaction();
                    }}
                    style={[
                        styles.retryButton,
                        { backgroundColor: theme.accent },
                    ]}
                >
                    <Text style={styles.retryText}>Try again</Text>
                </Pressable>
            </View>
        );
    }

    const isData = transaction.type === 'DATA';

    const network =
        NETWORKS[transaction.network.toUpperCase()] ?? {
            name: transaction.network,
            color: theme.accent,
        };

    const date = new Date(transaction.createdAt);

    const formattedDate = date.toLocaleDateString('en-NG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const formattedTime = date.toLocaleTimeString('en-NG', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    return (
        <SafeAreaView style={styles.box} edges={['bottom']}>
            <RefreshableScrollView
                refreshing={refreshing}
                onRefresh={handleRefresh}
                style={{ flex: 1, backgroundColor: theme.bg }}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.amountSection}>
                    <View
                        style={[
                            styles.networkIcon,
                            { backgroundColor: network.color },
                        ]}
                    >
                        <Text style={styles.networkInitial}>
                            {network.name === '9mobile'
                                ? '9m'
                                : network.name.charAt(0)}
                        </Text>
                    </View>

                    <Text style={[styles.transactionTitle, { color: theme.text }]}>
                        {network.name} {isData ? 'Data Purchase' : 'Airtime Purchase'}
                    </Text>

                    <Text style={[styles.amount, { color: theme.text }]}>
                        {naira(transaction.price ?? transaction.amount ?? 0)}
                    </Text>

                    <Text style={[styles.transactionDate, { color: theme.muted }]}>
                        {formattedDate} · {formattedTime}
                    </Text>
                </View>

                <View style={[styles.card, { backgroundColor: theme.card }]}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>
                        Transaction details
                    </Text>

                    <DetailRow
                        label="Transaction type"
                        value={isData ? 'Data purchase' : 'Airtime purchase'}
                        colors={theme}
                    />

                    <DetailRow
                        label="Network"
                        value={network.name}
                        colors={theme}
                    />

                    <DetailRow
                        label="Recipient"
                        value={transaction.phone}
                        colors={theme}
                    />

                    {isData && (
                        <>
                            <DetailRow
                                label="Data plan"
                                value={transaction.dataValue ?? '—'}
                                colors={theme}
                            />

                            <DetailRow
                                label="Validity category"
                                value={transaction.category ?? '—'}
                                colors={theme}
                            />
                        </>
                    )}

                    {!isData && (
                        <DetailRow
                            label="Airtime amount"
                            value={naira(transaction.amount ?? 0)}
                            colors={theme}
                        />
                    )}

                    <DetailRow
                        label="Transaction date"
                        value={formattedDate}
                        colors={theme}
                    />

                    <DetailRow
                        label="Transaction time"
                        value={formattedTime}
                        colors={theme}
                    />

                    <DetailRow
                        label="Transaction ID"
                        value={transaction._id}
                        colors={theme}
                        last
                    />
                </View>

                <Text style={[styles.footer, { color: theme.muted }]}>
                    Keep your transaction ID for future reference.
                </Text>
            </RefreshableScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    content: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    box: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    message: {
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
    },
    errorTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    retryButton: {
        marginTop: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    retryText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    amountSection: {
        alignItems: 'center',
        paddingVertical: 30,
    },
    networkIcon: {
        width: 58,
        height: 58,
        borderRadius: 29,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    networkInitial: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
    },
    transactionTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    amount: {
        fontSize: 34,
        fontWeight: '800',
        marginTop: 12,
    },
    transactionDate: {
        fontSize: 13,
        marginTop: 8,
    },
    card: {
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 10,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 15,
        gap: 16,
    },
    detailLabel: {
        fontSize: 13,
        flex: 1,
    },
    detailValue: {
        fontSize: 13,
        fontWeight: '600',
        flex: 1.3,
        textAlign: 'right',
    },
    footer: {
        fontSize: 12,
        textAlign: 'center',
        marginTop: 20,
    },
});
