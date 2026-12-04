
import { useCallback, useEffect, useState } from 'react';

import {
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
    useColorScheme,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { getPalette } from '@/components/data/auth';
import { useAuth } from '@/useContext/useContext';


function naira(value: number): string {
    return `₦${value.toLocaleString('en-NG', {
        maximumFractionDigits: 2,
    })}`;
}

function when(date: string): string {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return 'Not available';
    }

    return parsedDate.toLocaleString('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}


export default function WalletScreen() {
    const scheme = useColorScheme() ?? 'light';
    const dark = scheme === 'dark';
    const c = getPalette(dark);

    const { wallet, refreshWallet } = useAuth();

    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = useCallback(async () => {
        try {
            setIsRefreshing(true);

            await refreshWallet();
        } catch (error: unknown) {
            const message =
                error instanceof Error
                    ? error.message
                    : 'Could not retrieve wallet information.';

            Alert.alert('Wallet Error', message);
        } finally {
            setIsRefreshing(false);
        }
    }, [refreshWallet]);

    useEffect(() => {
        void handleRefresh();
    }, [handleRefresh]);


    const balance = wallet?.balance ?? 0;
    const totalFunded = wallet?.totalFunded ?? 0;
    const expenses = wallet?.expenses ?? 0;
    const profit = wallet?.profit ?? 0;

    const remainingPct =
        totalFunded > 0
            ? Math.min(
                  100,
                  Math.max(0, Math.round((balance / totalFunded) * 100)),
              )
            : 0;

    return (
        <SafeAreaView
            style={[s.safe, { backgroundColor: c.bg }]}
            edges={['top']}
        >
            <ScrollView
                contentContainerStyle={s.scroll}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={handleRefresh}
                        tintColor={c.brand}
                        colors={[c.brand]}
                    />
                }
            >

                <Text style={[s.title, { color: c.text }]}>
                    Wallet
                </Text>

                <Text style={[s.subtitle, { color: c.muted }]}>
                    Your balance, funding and earnings at a glance.
                </Text>


                <View
                    style={[
                        s.hero,
                        { backgroundColor: c.brand },
                    ]}
                >
                    <View style={s.blobA} />
                    <View style={s.blobB} />

                    <Text style={s.heroLabel}>
                        Available balance
                    </Text>

                    <Text
                        style={s.heroValue}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                    >
                        {naira(balance)}
                    </Text>

                    <View style={s.heroFooter}>
                        <View style={s.livePill}>
                            <View style={s.liveDot} />

                            <Text style={s.liveText}>
                                Active
                            </Text>
                        </View>

                        <Text style={s.heroMeta}>
                            Updated {wallet?.updatedAt
                                ? when(wallet.updatedAt)
                                : '—'}
                        </Text>
                    </View>
                </View>

                <View style={s.stats}>
                    {[
                        {
                            label: 'Total funded',
                            value: totalFunded,
                            dot: c.brand,
                        },
                        {
                            label: 'Expenses',
                            value: expenses,
                            dot: c.warn,
                        },
                        {
                            label: 'Profit',
                            value: profit,
                            dot: c.success,
                        },
                    ].map((item) => (
                        <View
                            key={item.label}
                            style={[
                                s.stat,
                                {
                                    backgroundColor: c.card,
                                    borderColor: c.line,
                                },
                            ]}
                        >
                            <View style={s.statHead}>
                                <View
                                    style={[
                                        s.dot,
                                        { backgroundColor: item.dot },
                                    ]}
                                />

                                <Text
                                    style={{
                                        color: c.muted,
                                        fontSize: 12,
                                    }}
                                    numberOfLines={1}
                                >
                                    {item.label}
                                </Text>
                            </View>

                            <Text
                                style={{
                                    color: c.text,
                                    fontSize: 16,
                                    fontWeight: '700',
                                    marginTop: 8,
                                }}
                                numberOfLines={1}
                                adjustsFontSizeToFit
                            >
                                {naira(item.value)}
                            </Text>
                        </View>
                    ))}
                </View>

                <View
                    style={[
                        s.panel,
                        {
                            backgroundColor: c.card,
                            borderColor: c.line,
                        },
                    ]}
                >
                    <View style={s.panelHead}>
                        <Text
                            style={[
                                s.panelTitle,
                                { color: c.text },
                            ]}
                        >
                            Funds remaining
                        </Text>

                        <Text
                            style={{
                                color: c.text,
                                fontWeight: '700',
                            }}
                        >
                            {remainingPct}%
                        </Text>
                    </View>

                    <View
                        style={[
                            s.track,
                            { backgroundColor: c.line },
                        ]}
                    >
                        <View
                            style={[
                                s.fill,
                                {
                                    backgroundColor: c.brand,
                                    width: `${remainingPct}%`,
                                },
                            ]}
                        />
                    </View>

                    <View style={s.legend}>
                        <Text
                            style={{
                                color: c.muted,
                                fontSize: 13,
                            }}
                        >
                            {naira(balance)} left
                        </Text>

                        <Text
                            style={{
                                color: c.muted,
                                fontSize: 13,
                            }}
                        >
                            of {naira(totalFunded)}
                        </Text>
                    </View>
                </View>

                <View
                    style={[
                        s.panel,
                        {
                            backgroundColor: c.card,
                            borderColor: c.line,
                        },
                    ]}
                >
                    <Text
                        style={[
                            s.panelTitle,
                            {
                                color: c.text,
                                marginBottom: 4,
                            },
                        ]}
                    >
                        Wallet details
                    </Text>

                    {[
                        {
                            label: 'Wallet',
                            value: wallet?.wallet ?? '—',
                        },
                        {
                            label: 'Created',
                            value: wallet?.createdAt
                                ? when(wallet.createdAt)
                                : '—',
                        },
                        {
                            label: 'Last updated',
                            value: wallet?.updatedAt
                                ? when(wallet.updatedAt)
                                : '—',
                        },
                        {
                            label: 'Wallet ID',
                            value: wallet?._id
                                ? `${wallet._id.slice(0, 6)}…${wallet._id.slice(-4)}`
                                : '—',
                        },
                    ].map((item, index) => (
                        <View
                            key={item.label}
                            style={[
                                s.row,
                                index > 0 && {
                                    borderTopWidth: StyleSheet.hairlineWidth,
                                    borderTopColor: c.line,
                                },
                            ]}
                        >
                            <Text
                                style={{
                                    color: c.muted,
                                    fontSize: 14,
                                }}
                            >
                                {item.label}
                            </Text>

                            <Text
                                style={{
                                    color: c.text,
                                    fontSize: 14,
                                    fontWeight: '600',
                                    flexShrink: 1,
                                    textAlign: 'right',
                                    marginLeft: 12,
                                }}
                            >
                                {item.value}
                            </Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}


const s = StyleSheet.create({
    safe: {
        flex: 1,
    },

    scroll: {
        padding: 20,
        paddingBottom: 32,
    },

    title: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 15,
        lineHeight: 21,
        marginTop: 6,
        marginBottom: 20,
    },

    hero: {
        borderRadius: 24,
        padding: 22,
        overflow: 'hidden',
    },

    blobA: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(255,255,255,0.12)',
        top: -60,
        right: -40,
    },

    blobB: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.08)',
        bottom: -40,
        left: -30,
    },

    heroLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },

    heroValue: {
        color: '#FFFFFF',
        fontSize: 42,
        fontWeight: '800',
        letterSpacing: -1,
        marginTop: 6,
    },

    heroFooter: {
        marginTop: 18,
        paddingTop: 14,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: 'rgba(255,255,255,0.35)',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
    },

    livePill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(255,255,255,0.18)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
    },

    liveDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#4ADE80',
    },

    liveText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },

    heroMeta: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },

    stats: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
        marginBottom: 14,
    },

    stat: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 16,
        padding: 14,
        minWidth: 0,
    },

    statHead: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },

    panel: {
        borderWidth: 1,
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingVertical: 16,
        marginTop: 4,
        marginBottom: 14,
    },

    panelHead: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    panelTitle: {
        fontSize: 15,
        fontWeight: '700',
    },

    track: {
        height: 10,
        borderRadius: 5,
        overflow: 'hidden',
    },

    fill: {
        height: 10,
        borderRadius: 5,
    },

    legend: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 13,
    },
});
