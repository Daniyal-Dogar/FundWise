import { useAuth } from "../context/authContext";
import { formatPKR } from "../lib/money";
import BalanceCard from "./BalanceCard";

export default function MainBalanceCard({ account, statementOption = false }) {
    const { profile } = useAuth();

    return (
        <BalanceCard
            type="Main Account"
            name={profile?.full_name ?? ""}
            balance={account ? formatPKR(account.balance) : "—"}
            accNumber={account?.account_number}
            statementOption={statementOption}
        />
    );
}
