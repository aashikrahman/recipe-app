import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const MealDetailPage = () => {
    const [details, setDetails] = useState([]);
    const { id } = useParams();

    const value = id;

    useEffect(() => {
        const fetchMealsData = async () => {
            try {
                const res = await axios.get(
                    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${value}`
                );
                setDetails(res.data.meals[0] || []);
                console.log(res.data.meals, "is okay");
            } catch (err) {
                console.log(err);
            }
        };

        fetchMealsData();
    }, [value]);

    return (
        <div>
            {" "}
            {details.strMeal} {id}
        </div>
    );
};

export default MealDetailPage;
