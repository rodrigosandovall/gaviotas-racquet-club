import Hero from "./components/Hero";
import ApartmentCard from "./components/ApartmentCard";
import { apartments } from "./data/apartments";
import Amenities from "./components/Amenities";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Hero />
      <Amenities />
      <Gallery />
      <main>
        <h2>Nuestros departamentos</h2>
        <div className="apartments">
          {apartments.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      </main>
      <Location />
      <Footer />
    </>
  );
}

export default App;
