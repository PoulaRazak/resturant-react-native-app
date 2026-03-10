import { View, TextInput, StyleSheet, Text, FlatList, ScrollView, Image, StatusBar} from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";
import MealsCard from "../components/mealCard";


export default function Meals() {

    const [meals, setMeals] = useState([]);

    async function getMeals() {
    try {
        const response = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/search.php?f=c"
        );

        setMeals(response.data.meals);

    } catch (error) {
        console.log(error);
    }
}

    useEffect(() => {
        getMeals();
    }, []);
    return <>
        <View
            style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: 12,
                gap: 4,
                backgroundColor: "",
            }}   
        >
            <StatusBar barStyle="dark-content" backgroundColor="white" />
            <TextInput
                style={[styles.SearchTextInput, { padding: 16 }]}
                placeholder="Search pizza, burger, etc"
            />
            {/* <ScrollView> */}
                    {/* {meals.map((meal) =>
                   <MealsCard key={meal.idMeal} meal={meal}/>
                    )} */}

                    <FlatList
                    // showsVerticalScrollIndicator={false}
                    data={meals}
                    renderItem={({item})=>{ return <MealsCard meal={item}/>}}
                    keyExtractor={(item) => item.idMeal}
                    onEndReached={()=>{}}
                    numColumns={2}
                    />
            {/* </ScrollView> */}
        </View>
    </>
}


const styles = StyleSheet.create({
    SearchTextInput: {
        backgroundColor: "#F2F2F2",
        borderRadius: 12,
        fontSize: 16,
        fontWeight: "400",
        color: "#000000",
    },
});
