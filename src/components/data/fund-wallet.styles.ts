
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    bod: {
        flex: 1
    },
    screen: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerIcon: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: '#4A3DE015',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 23,
        fontWeight: '800',
    },
    subtitle: {
        fontSize: 13,
        marginTop: 4,
    },
    balanceCard: {
        padding: 20,
        borderRadius: 20,
        marginBottom: 22,
    },
    balanceTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceLabel: {
        color: '#FFFFFFCC',
        fontSize: 13,
        marginBottom: 8,
    },
    balanceAmount: {
        color: '#FFFFFF',
        fontSize: 29,
        fontWeight: '800',
    },
    balanceIcon: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: '#FFFFFF20',
        alignItems: 'center',
        justifyContent: 'center',
    },
    balanceDivider: {
        height: 1,
        backgroundColor: '#FFFFFF35',
        marginVertical: 18,
    },
    balanceBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceSmallLabel: {
        color: '#FFFFFFAA',
        fontSize: 12,
        marginBottom: 5,
    },
    balanceSmallAmount: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    balanceStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF20',
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#70F0A7',
        marginRight: 7,
    },
    statusText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    successCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 14,
        marginBottom: 20,
    },
    successIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    successTextContainer: {
        flex: 1,
    },
    successTitle: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 4,
    },
    successDescription: {
        fontSize: 12,
        lineHeight: 18,
    },
    formCard: {
        padding: 18,
        borderRadius: 18,
        borderWidth: 1,
        marginBottom: 18,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 9,
    },
    amountInputContainer: {
        height: 62,
        borderRadius: 12,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    currencySymbol: {
        fontSize: 23,
        fontWeight: '700',
        marginRight: 10,
    },
    amountInput: {
        flex: 1,
        height: '100%',
        fontSize: 22,
        fontWeight: '700',
    },
    limitRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 9,
    },
    limitText: {
        fontSize: 10,
    },
    quickLabel: {
        fontSize: 13,
        fontWeight: '600',
        marginTop: 23,
        marginBottom: 11,
    },
    quickAmounts: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 9,
    },
    quickAmountButton: {
        paddingHorizontal: 14,
        paddingVertical: 11,
        borderRadius: 10,
        borderWidth: 1,
    },
    quickAmountText: {
        fontSize: 12,
        fontWeight: '700',
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 10,
        marginTop: 18,
        gap: 8,
    },
    errorText: {
        flex: 1,
        fontSize: 12,
        lineHeight: 18,
    },
    fundButton: {
        height: 54,
        borderRadius: 13,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
        gap: 9,
    },
    fundButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    infoCard: {
        flexDirection: 'row',
        padding: 15,
        borderRadius: 14,
        borderWidth: 1,
    },
    infoIcon: {
        marginRight: 11,
        marginTop: 1,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoTitle: {
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 6,
    },
    infoDescription: {
        fontSize: 12,
        lineHeight: 19,
    },
});
