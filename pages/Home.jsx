import { useContext } from "react";
import { MealContext } from "../context/MealContext";
import MealCards from "../components/MealCards";
import Search from "../components/Search";
import Banner from "../components/Banner";

const Home = () => {
  const { meals } = useContext(MealContext);

  return (
    <div>
      <Banner />
      <Search />
      <div className="main-wrapper">
        {meals &&
          meals.map((data) => {
            return (
              <>
                <div className="meals-wrapper" key={data.idMeal}>
                  <MealCards mealData={data} />
                </div>
              </>
            );
          })}
      </div>
    </div>
  );
};

export default Home;
