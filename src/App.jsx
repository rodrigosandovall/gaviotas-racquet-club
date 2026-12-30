import Hero from "./components/Hero";
import ApartmentCard from "./components/ApartmentCard";
import { apartments } from "./data/apartments";
import "./App.css";

function App() {
  return (
    <>
      <Hero />
      <main>
        <h2>Nuestros departamentos</h2>
        <div className="apartments">
          {apartments.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
