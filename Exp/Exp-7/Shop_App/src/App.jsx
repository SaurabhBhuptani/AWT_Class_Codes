import Carousel from "./components/Carousel";
import Accordion from "./components/Accordion";
import ShoppingList from "./components/ShoppingList";

function App() {
  return (
    <div className="container">
      <h1>Shop App</h1>
      <Carousel />
      <Accordion />
      <ShoppingList />
    </div>
  );
}

export default App;