import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const MealContext = createContext();

export const MealProvider = ({ children }) => {
    const [meals, setMeals] = useState([]);
    const [searchTearm, setSerchTearm] = useState("chicken");

    const fetchMeals = async (query) => {
        try {
            const res = await axios.get(
                `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
            );
            setMeals(res.data.meals);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchMeals(searchTearm);
    }, [searchTearm]);

    return (
        <MealContext.Provider value={{ meals, setSerchTearm }}>
            {children}
        </MealContext.Provider>
    );
};
