import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { useFocusEffect } from "expo-router";
import React from "react";
import { PersonService } from "../../services/personService";
import { Person } from "../../types/person";
import PersonCard from "../../components/person/PersonCard";
import { COLORS } from "../../constants/theme";

export default function PeopleScreen() {
    const { eventId } = useLocalSearchParams();

    const [people, setPeople] = useState<Person[]>([]);

    useFocusEffect(
        React.useCallback(() => {
            loadPeople();
        }, [eventId])
    );

    async function loadPeople() {
        const data = await PersonService.getPeopleByEvent(
            Number(eventId)
        );
        setPeople(data);
    }

    return (
        <SafeAreaView style={styles.container}>

            <FlatList
                data={people}
                keyExtractor={(item) => item.id!.toString()}
                renderItem={({ item }) => (
                    <PersonCard person={item} />
                )}
                ListHeaderComponent={
                    <Text style={styles.title}>
                        People
                    </Text>
                }
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() =>
                    router.push({
                        pathname: "/person/create",
                        params: { eventId: String(eventId) },
                    })
                }
            >
                <Text style={styles.plus}>+</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    title: {
        fontSize: 32,
        fontWeight: "800",
        padding: 20,
    },

    fab: {
        position: "absolute",
        right: 24,
        bottom: 24,
        width: 65,
        height: 65,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
    },

    plus: {
        color: "white",
        fontSize: 34,
        fontWeight: "700",
    },
});