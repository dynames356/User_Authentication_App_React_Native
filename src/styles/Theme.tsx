import { StyleSheet } from "react-native";

export const UIViewStyles = StyleSheet.create({
    homeTextDesc: {
        textAlign: 'center',
        fontSize: 16,
        marginBottom: 10,
    },
    textTitle: {
        fontSize: 32, 
        fontWeight: "bold", 
        margin: 10
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 8,
        padding: 10,
        marginHorizontal: 10,
        marginVertical: 5
    },
    input: {
        flex: 1,
        fontSize: 16
    },
    inputValidationFail: {
        marginHorizontal: 10,
        marginVertical: 2.5,
        flex: 1,
        fontSize: 10,
        fontWeight: "bold",
        color: "red"
    },
    buttonIcon: {
        width: 20,
        height: 20,
        margin: 5,
        resizeMode: 'contain',
    },
    button: {
        marginHorizontal: 20,
        borderRadius: 8
    }
});