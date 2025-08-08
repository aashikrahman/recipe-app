import { Link } from "react-router-dom";

const MealCards = ({ mealData }) => {
    return (
        <div className="cards">
            <img className="img-fluid" src={mealData.strMealThumb} alt="" />
            <h3>{mealData.strMeal}</h3>
            <p>{mealData.strCategory}</p>

            <Link to={`/meal/${mealData.idMeal}`}>Read Mored</Link>
        </div>
    );
};

export default MealCards;
