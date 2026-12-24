import AutoFocus from './Components/AutoFocus';
import Navbar from './Components/Navbar';
import Products from './Components/Products';
// import CartContext from './Components/CartContext';
// import Reducer from './Components/Reducer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <AutoFocus />
      <Products />

      {/* <CartContext /> */}

      {/* <Reducer /> */ }
    </div >
  );
}

export default App;
