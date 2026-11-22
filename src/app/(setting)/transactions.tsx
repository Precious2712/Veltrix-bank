
import { useCallback, useEffect, useState } from 'react';

import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
    useColorScheme,
} from 'react-native';

import { useRouter } from 'expo-router';

import { getTransactionHistory } from '@/components/data/profile.service';
import { Colors } from '@/constants/theme';

import type {
    TopUp,
    TransactionHistoryResponse,
} from '@/components/data/profile.types';

import TransactionHistory from '@/components/transaction-history';

export default function TransactionsPage() {
    const router = useRouter();

    const scheme = useColorScheme();
    const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

    const [transactions, setTransactions] =
        useState<TransactionHistoryResponse | null>(null);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTransactions = useCallback(async () => {
        try {
            setError(null);

            const response = await getTransactionHistory();

            setTransactions(response);
        } catch (err) {
            console.error('Transaction history error:', err);

            setError('Unable to load your transaction history.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchTransactions();
    }, [fetchTransactions]);

    const handleRefresh = useCallback(async () => {
        setRefreshing(true);

        try {
            await fetchTransactions();
        } finally {
            setRefreshing(false);
        }
    }, [fetchTransactions]);

    const handleTransactionPress = (transaction: TopUp) => {
        router.push({
            pathname: '/(setting)/transaction-details',
            params: {
                id: transaction._id,
            },
        });
    };

    if (loading && !transactions) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <ActivityIndicator
                    size="large"
                    color={scheme === 'dark' ? '#9C96FF' : '#4A3DE0'}
                />

                <Text style={[styles.message, { color: colors.textSecondary }]}>
                    Loading transactions...
                </Text>
            </View>
        );
    }

    if (error && !transactions) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <Text style={[styles.message, { color: colors.text }]}>
                    {error}
                </Text>

                <Pressable
                    onPress={() => {
                        setLoading(true);
                        void fetchTransactions();
                    }}
                    style={styles.retryButton}
                >
                    <Text style={styles.retryText}>Try again</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <TransactionHistory
            data={transactions?.topUps ?? []}
            onPressItem={handleTransactionPress}
            refreshing={refreshing}
            onRefresh={handleRefresh}
        />
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    message: {
        fontSize: 14,
        textAlign: 'center',
        marginTop: 12,
    },
    retryButton: {
        marginTop: 18,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: '#4A3DE0',
    },
    retryText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
