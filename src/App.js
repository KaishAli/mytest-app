
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CartPage from './CartPage';
import LandingPage from './LandingPage';
import Homepage from './Homepage';

import { useState } from 'react';



function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  return (
        <Router>
       <Routes>
        <Route path="/" element={<LandingPage setUser={setUser} />} />
        <Route path="/home" element={<Homepage cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
