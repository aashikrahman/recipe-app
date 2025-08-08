import { useContext } from "react";
import { MealContext } from "../context/MealContext";

function Search() {
    const { setSerchTearm } = useContext(MealContext);

    const onHanedelSearch = (e) => {
        setSerchTearm(e.target.value);
    };
    return (
        <div className="search">
            <input type="search" onChange={(e) => onHanedelSearch(e)} />
        </div>
    );
}

export default Search