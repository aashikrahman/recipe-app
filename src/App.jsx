import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Favourite from "../pages/Favourite";
import MealDetailPage from "../pages/MealDetailPage";
import { MealProvider } from "../context/MealContext";
import Header from "../components/Header";
import Search from "../components/Search";

const App = () => {
  return (
    <>
      <MealProvider>
        <Header />
        <div className="container">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/meal/:id" element={<MealDetailPage />} />
              <Route path="/fav" element={<Favourite />} />
            </Routes>
          </BrowserRouter>
        </div>

      </MealProvider>
    </>
  );
};

export default App;
