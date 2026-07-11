import { useState, useEffect } from "react";
import { Alert, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import InputField from "../../components/common/InputField";
import PrimaryButton from "../../components/common/PrimaryButton";
import SelectField from "../../components/common/SelectField";

import { PersonService } from "../../services/personService";
import { COLORS } from "../../constants/theme";

export default function CreatePersonScreen() {
    const { eventId, personId } = useLocalSearchParams();
    console.log("Create Person Screen Loaded");
    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [currentPerson, setCurrentPerson] = useState<any>(null);
    const [category, setCategory] = useState("student");

    useEffect(() => {
        if (personId) {
            loadPerson();
        }
    }, []);

    async function loadPerson() {
        const person =
            await PersonService.getPerson(
                Number(personId)
            );
        setName(person.name);
        setCompany(person.company);
        setRole(person.role);
        setCategory(person.category);
        setCurrentPerson(person);
    }
    async function handleSave() {
        if (!name) {
            Alert.alert("Name is required");
            return;
        }

        try {
            if (personId) {
                await PersonService.updatePerson(Number(personId), {
                    event: Number(eventId),
                    name,
                    company,
                    role,
                    category,
                    topics_discussed: currentPerson?.topics_discussed ?? "",
                    projects: currentPerson?.projects ?? "",
                    how_they_help_me: currentPerson?.how_they_help_me ?? "",
                    how_i_can_help: currentPerson?.how_i_can_help ?? "",
                    rating: currentPerson?.rating ?? 3,
                });

                Alert.alert("Success", "Person Updated");

            } else {
                await PersonService.createPerson({
                    event: Number(eventId),
                    name,
                    company,
                    role,
                    category,
                    topics_discussed: "",
                    projects: "",
                    how_they_help_me: "",
                    how_i_can_help: "",
                    rating: 3,
                });

                Alert.alert("Success", "Person Added");
            }

            router.back();

        } catch (e) {
            console.log(e);
            Alert.alert("Error");
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                <Text style={styles.title}>
                    {personId ? "Edit Person" : "Add Person"}
                </Text>

                <InputField
                    label="Name"
                    value={name}
                    onChangeText={setName}
                />

                <InputField
                    label="Company"
                    value={company}
                    onChangeText={setCompany}
                />

                <InputField
                    label="Role"
                    value={role}
                    onChangeText={setRole}
                />

                <SelectField
                    label="Category"
                    value={category}
                    options={[
                        "founder",
                        "creator",
                        "student",
                        "recruiter",
                        "builder",
                        "other",
                    ]}
                    onSelect={setCategory}
                />

                <PrimaryButton
                    title={
                        personId
                            ? "Save Changes"
                            : "Save Person"
                    }
                    onPress={handleSave}
                />

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 30,
        fontWeight: "800",
        marginBottom: 24,
    },
});