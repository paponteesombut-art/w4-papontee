import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";

export default function Ahome() {
    const [text, setText] = useState("");
    const [fruit, setFruit] = useState("");

    // Load data when the component first renders
    useEffect(() => {
        loadFruit();
    }, []);

    async function saveFruit() {
        if (text.trim() === "") return; // Prevent saving empty strings
        await AsyncStorage.setItem("fruit", text);
        setFruit(text);
        setText("");
    }

    async function loadFruit() {
        const data = await AsyncStorage.getItem("fruit");
        if (data !== null) {
            setFruit(data); // No need for .toString() as getItem returns a string
        }
    }

    async function deleteFruit() {
        await AsyncStorage.removeItem("fruit");
        setFruit("");
    }

    return (
        <View style={MyStyle.container}>
            <Text style={MyStyle.header}>Favorite Fruit: {fruit || ""}</Text>
            
            <TextInput 
                style={MyStyle.input} 
                value={text} 
                onChangeText={setText} 
                placeholder="Enter a fruit..."                            
            />

            <TouchableOpacity style={MyStyle.button} onPress={saveFruit}>
                <Text style={MyStyle.buttonText}>Submit</Text>
            </TouchableOpacity>

            {/* Added the onPress trigger here */}
            <TouchableOpacity onPress={deleteFruit}>
                <Text>Delete</Text>
            </TouchableOpacity>
        </View>
    );
}

const MyStyle = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff'
    },
    header: {
        fontSize: 20,
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        width: "80%",
        padding: 10,
        borderRadius: 5,
        marginBottom: 10
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 5,
        width: "80%",
        alignItems: 'center',
        marginTop: 10
    },
    deleteBtn: {
        backgroundColor: '#FF3B30',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold'
    }
});