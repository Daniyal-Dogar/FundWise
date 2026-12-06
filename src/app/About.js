
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function About() {
    return (
        <ScrollView style={styles.background}>
            <View style={styles.container}>

                <View style={styles.card}>
                    <Text style={styles.heading}>Project Title</Text>
                    <Text style={styles.projectTitle}>
                        Fundwise: A Digital Banking Application with
                        Integrated Virtual Budget Management
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.heading}>Problem Statement</Text>
                    <Text style={styles.description}>
                        Traditional banking applications display available money as a single balance,
                        making it difficult to separate funds for different financial goals. Users often
                        rely on separate budgeting applications to manage expenses, but these
                        applications do not restrict actual spending. Due to which money reserved for
                        important purposes may be spent unintentionally. There is a need for a banking
                        application that integrates budgeting with financial transactions through
                        separate virtual accounts.
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.heading}>Project Objectives</Text>

                    <Text style={styles.bullet}>• Develop a simulated banking application supporting deposits, withdrawals, and money transfers.</Text>
                    <Text style={styles.bullet}>• Allow users to create multiple virtual budget accounts for different purposes.</Text>
                    <Text style={styles.bullet}>• Enable fund allocation and transfers between accounts.</Text>
                    <Text style={styles.bullet}>• Enforce independent spending limits for each virtual account.</Text>
                    <Text style={styles.bullet}>• Maintain transaction histories for all accounts.</Text>
                    <Text style={styles.bullet}>• Provide spending analytics and financial reports.</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.heading}>Proposed Solution</Text>
                    <Text style={styles.description}>
                        A mobile banking application developed using React Native and JavaScript.
                        Users register and receive a simulated primary bank account where all incoming
                        funds are initially deposited. Users can create multiple virtual budget accounts,
                        such as Monthly Spending, Hospital Savings, and House Mortgage, and allocate
                        portions of their primary account balance to these accounts. Each virtual account
                        maintains an independent balance and transaction history. Users can send money
                        to other registered users directly from a selected virtual account, with
                        transactions restricted to that account's available balance. The application also
                        supports transfers between virtual accounts, financial reports, and spending
                        analytics. All banking operations are simulated within the application without
                        requiring integration with actual banking institutions.
                    </Text>
                </View>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        backgroundColor: "#f7f7f7",
    },

    container: {
        padding: 15,
        paddingBottom: 25,
    },

    card: {
        backgroundColor: "#ffffff",
        padding: 18,
        borderRadius: 15,
        marginBottom: 15,

        elevation: 3,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
    },

    heading: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#01555b",
        marginBottom: 12,
    },

    projectTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333333",
        lineHeight: 24,
    },

    description: {
        fontSize: 14,
        color: "#555555",
        lineHeight: 23,
        textAlign: "justify",
    },

    bullet: {
        fontSize: 14,
        color: "#555555",
        lineHeight: 23,
        marginBottom: 10,
    },

});
