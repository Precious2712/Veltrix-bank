
import { useMemo } from 'react';

import {
    Pressable,
    SectionList,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';

import { Colors } from '@/constants/theme';
import type { TopUp } from './data/profile.types';

const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

type TransactionSection = {
    title: string;
    data: TopUp[];
};

type TransactionHistoryProps = {
    data: TopUp[];
    onPressItem: (transaction: TopUp) => void;
    refreshing: boolean;
    onRefresh: () => void;
};

const NETWORKS: Record<
    string,
    { name: string; bg: string; fg: string; mark: string }
> = {
    MTN: {
        name: 'MTN',
        bg: '#FFCC00',
        fg: '#1A1A1A',
        mark: 'MTN',
    },
    GLO: {
        name: 'Glo',
        bg: '#3FAE49',
        fg: '#FFFFFF',
        mark: 'glo',
    },
    AIRTEL: {
        name: 'Airtel',
        bg: '#E4002B',
        fg: '#FFFFFF',
        mark: 'A',
    },
    '9MOBILE': {
        name: '9mobile',
        bg: '#006B3F',
        fg: '#FFFFFF',
        mark: '9m',
    },
};

const naira = (amount: number) =>
    `₦${Number(amount || 0).toLocaleString('en-NG')}`;

const formatPhone = (phone: string) =>
    /^\d{11}$/.test(phone)
        ? `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`
        : phone || '—';

const formatTime = (date: Date) => {
    let hours = date.getHours();

    const minutes = String(date.getMinutes()).padStart(2, '0');
    const period = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12;

    return `${hours}:${minutes} ${period}`;
};

const dayKey = (date: Date) =>
    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

const dayLabel = (date: Date) => {
    const today = new Date();
    const yesterday = new Date();

    yesterday.setDate(today.getDate() - 1);

    if (dayKey(date) === dayKey(today)) return 'Today';

    if (dayKey(date) === dayKey(yesterday)) return 'Yesterday';

    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};

function groupByDay(items: TopUp[]): TransactionSection[] {
    const sorted = [...items]
        .filter((item) => !isNaN(new Date(item.createdAt).getTime()))
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
        );

    const groups = new Map<string, TransactionSection>();

    sorted.forEach((item) => {
        const date = new Date(item.createdAt);
        const key = dayKey(date);

        if (!groups.has(key)) {
            groups.set(key, {
                title: dayLabel(date),
                data: [],
            });
        }

        groups.get(key)?.data.push(item);
    });

    return Array.from(groups.values());
}

type TransactionItemProps = {
    item: TopUp;
    theme: {
        text: string;
        card: string;
        border: string;
        muted: string;
        accent: string;
        accentSoft: string;
    };
    onPress: (transaction: TopUp) => void;
};

function TransactionItem({
    item,
    theme,
    onPress,
}: TransactionItemProps) {
    const network =
        NETWORKS[String(item.network).toUpperCase()] ?? {
            name: item.network || 'Network',
            bg: theme.accent,
            fg: '#FFFFFF',
            mark: '•',
        };

    const isData = item.type === 'DATA';

    const title = isData
        ? `${network.name} ${item.dataValue || 'Data'}`
        : `${network.name} Airtime`;

    const category =
        isData && item.category
            ? item.category.charAt(0) +
            item.category.slice(1).toLowerCase()
            : null;

    const time = formatTime(new Date(item.createdAt));

    return (
        <Pressable
            onPress={() => onPress(item)}
            style={({ pressed }) => [
                styles.item,
                {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: pressed ? 0.7 : 1,
                },
            ]}
        >
            <View style={[styles.logo, { backgroundColor: network.bg }]}>
                <Text style={[styles.logoText, { color: network.fg }]}>
                    {network.mark}
                </Text>
            </View>

            <View style={styles.middle}>
                <Text
                    style={[styles.title, { color: theme.text }]}
                    numberOfLines={1}
                >
                    {title}
                </Text>

                <Text
                    style={[styles.subtitle, { color: theme.muted }]}
                    numberOfLines={1}
                >
                    {formatPhone(item.phone)} · {time}
                </Text>
            </View>

            <View style={styles.right}>
                <Text style={[styles.amount, { color: theme.text }]}>
                    -{naira(item.price ?? item.amount ?? 0)}
                </Text>

                <View
                    style={[
                        styles.chip,
                        { backgroundColor: theme.accentSoft },
                    ]}
                >
                    <Text style={[styles.chipText, { color: theme.accent }]}>
                        {isData
                            ? category
                                ? `Data · ${category}`
                                : 'Data'
                            : 'Airtime'}
                    </Text>
                </View>
            </View>
        </Pressable>
    );
}

export default function TransactionHistory({
    data,
    onPressItem,
}: TransactionHistoryProps) {
    const scheme = useColorScheme();
    const isDark = scheme === 'dark';

    const base = Colors[isDark ? 'dark' : 'light'];

    const theme = {
        bg: base.background,
        text: base.text,
        accent: isDark ? '#9C96FF' : '#4A3DE0',
        card: base.backgroundElement,
        border: base.backgroundSelected,
        muted: base.textSecondary,
        accentSoft: isDark
            ? 'rgba(156,150,255,0.14)'
            : 'rgba(74,61,224,0.10)',
    };

    const list = data ?? [];

    const sections = useMemo(
        () => groupByDay(list),
        [list],
    );

    const total = useMemo(
        () =>
            list.reduce(
                (sum, transaction) =>
                    sum +
                    Number(transaction.price ?? transaction.amount ?? 0),
                0,
            ),
        [list],
    );

    const Header = (
        <View style={[styles.summary, { backgroundColor: theme.accent }]}>
            <View style={styles.bubble} />

            <Text style={styles.sumLabel}>Total recorded purchases</Text>

            <Text style={styles.sumValue}>{naira(total)}</Text>

            <Text style={styles.sumSub}>
                {list.length}{' '}
                {list.length === 1 ? 'transaction' : 'transactions'}
            </Text>
        </View>
    );

    return (
        <SectionList<TopUp, TransactionSection>
            style={{ flex: 1, backgroundColor: theme.bg }}
            contentContainerStyle={styles.content}
            sections={sections}
            keyExtractor={(item) => item._id}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={Header}
            renderSectionHeader={({ section }) => (
                <Text
                    style={[
                        styles.sectionTitle,
                        { color: theme.muted },
                    ]}
                >
                    {section.title.toUpperCase()}
                </Text>
            )}
            renderItem={({ item }) => (
                <TransactionItem
                    item={item}
                    theme={theme}
                    onPress={onPressItem}
                />
            )}
            ListEmptyComponent={
                <View style={styles.empty}>
                    <Text style={styles.emptyIcon}>🧾</Text>

                    <Text style={[styles.emptyTitle, { color: theme.text }]}>
                        No transactions yet
                    </Text>

                    <Text style={[styles.emptySubtitle, { color: theme.muted }]}>
                        Your airtime and data purchases will appear here.
                    </Text>
                </View>
            }
        />
    );
}

const styles = StyleSheet.create({
    content: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    summary: {
        marginTop: 12,
        padding: 22,
        borderRadius: 24,
        overflow: 'hidden',
    },
    bubble: {
        position: 'absolute',
        top: -40,
        right: -30,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255,255,255,0.14)',
    },
    sumLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 13,
        fontWeight: '600',
    },
    sumValue: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '800',
        marginTop: 4,
    },
    sumSub: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 13,
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1.2,
        marginTop: 24,
        marginBottom: 10,
        marginLeft: 4,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 18,
        borderWidth: 1,
        marginBottom: 10,
    },
    logo: {
        width: 46,
        height: 46,
        borderRadius: 23,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    logoText: {
        fontSize: 11,
        fontWeight: '800',
    },
    middle: {
        flex: 1,
        paddingRight: 8,
    },
    title: {
        fontSize: 15,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 12,
        marginTop: 3,
    },
    right: {
        alignItems: 'flex-end',
    },
    amount: {
        fontSize: 15,
        fontWeight: '800',
    },
    chip: {
        marginTop: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
    },
    chipText: {
        fontSize: 10,
        fontWeight: '700',
    },
    empty: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyIcon: {
        fontSize: 44,
        marginBottom: 12,
    },
    emptyTitle: {
        fontSize: 17,
        fontWeight: '700',
    },
    emptySubtitle: {
        fontSize: 13,
        marginTop: 6,
        textAlign: 'center',
    },
});
