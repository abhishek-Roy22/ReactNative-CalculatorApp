import { Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
    label: string,
    onPress: () => void,
    type: string,
    size: string,
}

export default function CalcButton({label, onPress, type, size}: Props) {
    const getButtonStyle = () => {
        switch (type) {
            case 'operator':
                return styles.operatorButton;
            case 'utility':
                return styles.utilityButton;
            default:
                return styles.defaultButton;
        }
    }

    const getTextStyle = () => {
        switch (type) {
            case "operator":
                return styles.operatorText;
            case "utility":
                return styles.utilityText;
            default:
                return styles.defaultText;
        }
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                getButtonStyle(),
                size === 'wide' && styles.wideButton
            ]}
            onPress={() => onPress(label)}
            activeOpacity={0.7}
        >
            <Text style={[styles.text, getTextStyle()]}>
                {label === '*' ? 'x' : label}
            </Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#333",
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: "center",
        alignItems: "center",
        margin: 6,
    },
    wideButton: {
        width: 170,
        alignItems: "flex-start",
        paddingLeft: 30,
    },
    defaultButton: {
        backgroundColor: "#333",
    },
    operatorButton: {
        backgroundColor: "#F89F1B",
    },
    utilityButton: {
        backgroundColor: "#A5A5A5",
    },
    text: {
        fontSize: 28,
    },
    defaultText: {
        color: "#fff",
    },
    operatorText: {
        color: "#fff",
    },
    utilityText: {
        color: "#000",
    },
});