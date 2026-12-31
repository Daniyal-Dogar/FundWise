// Every color, radius and shadow in the app. Change a value here to change it everywhere.
export const colors = {
    primary: "#01555b",
    primaryTint: "#e6f2f2",
    onPrimary: "#ffffff",
    onPrimarySoft: "#d3e7e8",
    background: "#f5f7f7",
    card: "#ffffff",
    text: "#1f2929",
    muted: "#5f6b6c",
    placeholder: "#6b7778",
    danger: "#c62835",
    success: "#1b7a32",
    border: "#7f8c8d", // input outlines, 3:1 against white
    divider: "#dde5e5", // decorative lines only
    switchOff: "#7f8c8d",
    progress: "#017a80",
    progressTrack: "#dfe9e9",
    frozen: "#52696a",
    chip: "#d6c28a",
    chipLine: "#8e805b",
    overlay: "rgba(0,0,0,0.45)"
};

export const radius = { sm: 10, md: 14, lg: 18 };

export const shadow = {
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3
};

export const card = { backgroundColor: colors.card, borderRadius: radius.lg, ...shadow };

// Digits of equal width, so amounts line up
export const tabular = { fontVariant: ["tabular-nums"] };
