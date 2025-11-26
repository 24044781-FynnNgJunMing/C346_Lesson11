import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { datasource } from "./Data";

const Edit = ({ navigation, route }) => {
    const [letter, setLetter] = useState(route.params.key);

    const handleDelete = () => {
        let indexnum = 1;
        if (route.params.type === "Vowels") {
            indexnum = 0;
        }

        Alert.alert(
            "Are you sure?",
            "",
            [
                {
                    text: "Yes",
                    onPress: () => {
                        datasource[indexnum].data.splice(route.params.index, 1);
                        navigation.navigate("Home");
                    }
                },
                {
                    text: "No",
                    style: "cancel"
                }
            ]
        );
    };

    return (
        <View>
            <View style={{ height: 50, backgroundColor: "black" }} />

            <Text>Letter:</Text>
            <TextInput
                value={letter}
                maxLength={1}
                onChangeText={setLetter}
                style={{ borderWidth: 1, padding: 5, marginBottom: 20 }}
            />

            <View style={{ flexDirection: "row" }}>
                <View style={{ flex: 1, marginRight: 5 }}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let indexnum = 1;
                            if (route.params.type === "Vowels") {
                                indexnum = 0;
                            }
                            datasource[indexnum].data[route.params.index].key = letter;
                            navigation.navigate("Home");
                        }}
                    />
                </View>

                <View style={{ flex: 1, marginLeft: 5 }}>
                    <Button
                        title="Delete"
                        color="red"
                        onPress={handleDelete}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;
