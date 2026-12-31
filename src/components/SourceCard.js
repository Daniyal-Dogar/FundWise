import { StyleSheet, Text } from "react-native";
import { formatPKR } from "../lib/money";
import BalanceCard from "./BalanceCard";
import LoadState from "./LoadState";
import MainBalanceCard from "./MainBalanceCard";
import { colors } from "../theme";

export default function SourceCard({ source, statementOption = false, large = false }) {
    const { miniId, mini, account, summary, loading, error, reload } = source;

    return (
        <>
            {miniId ? (
                <BalanceCard
                    type="Mini Account"
                    name={mini?.name ?? ""}
                    balance={mini ? formatPKR(mini.remaining) : "..."}
                    statementOption={statementOption && Boolean(mini)}
                    miniId={miniId}
                    large={large}
                />
            ) : (
                <MainBalanceCard account={account} statementOption={statementOption} />
            )}
            <LoadState loading={loading} error={error} onRetry={() => reload()} />
            {miniId && !loading && !error && !mini ? (
                <Text style={styles.warning}>This mini account no longer exists.</Text>
            ) : null}
            {miniId && mini && summary.locked ? <LockNotice summary={summary} /> : null}
        </>
    );
}

export function LockNotice({ summary }) {
    return (
        <Text style={styles.warning} accessibilityRole="alert">
            Mini accounts are locked: they hold PKR {formatPKR(-summary.unallocated)} more than your main
            balance. Lower or delete a mini account, or add money.
        </Text>
    );
}

const styles = StyleSheet.create({
    warning: {
        color: colors.danger,
        fontSize: 14,
        lineHeight: 20,
        backgroundColor: colors.card,
        borderLeftWidth: 4,
        borderLeftColor: colors.danger,
        borderRadius: 10,
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 8
    }
});
