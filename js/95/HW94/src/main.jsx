import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import BuyAHome from './BuyAHome';
import SellAHome from './SellAHome';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<App />} >
          <Route index={true} element={<Home />} />
          <Route path="/buyAHome" element={<BuyAHome />} />
          <Route path="/sellAHome" element={<SellAHome />} />

        </Route>

      </Routes>

    </BrowserRouter>

  </StrictMode>,
)
