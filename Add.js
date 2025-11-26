import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { datasource } from "./Data";
import { useNavigation } from "@react-navigation/native";

const Add = () => {
    const [letter, setLetter] = useState("");
    const [letterType, setLetterType] = useState("Vowels");
    const navigation = useNavigation();

    return (
        <View>
            <View style={{ height: 50, backgroundColor: "black", }} />

            <Text>Letter:</Text>
            <TextInput
                style={{ borderWidth: 1, padding: 5 }}
                maxLength={1}
                value={letter}
                onChangeText={setLetter}
            />

            <Text>Type:</Text>
            <Picker
                selectedValue={letterType}
                onValueChange={setLetterType}
            >
                <Picker.Item label="Vowels" value="Vowels" />
                <Picker.Item label="Consonants" value="Consonants" />
            </Picker>

            <Button
                title="Submit"
                onPress={() => {
                    let item = { key: letter };
                    let indexnum;

                    if (letterType == "Vowels") {
                        indexnum = 0;
                    } else {
                        indexnum = 1;
                    }

                    datasource[indexnum].data.push(item);

                    navigation.navigate("Home");
                }}
            />
        </View>
    );
};

export default Add;
