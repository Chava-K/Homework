import './App.css';
import { Outlet, NavLink } from 'react-router-dom';

function App() {

  return (
    <>
      <header>
        <h1>Prime Real Estate</h1>
        <nav>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/BuyAHome">Buy A Home</NavLink></li>
            <li><NavLink to="/SellAHome">Sell A Home</NavLink></li>
          </ul>
        </nav>
      </header>
      <hr />
      <Outlet/>
    </>
  )
}

export default App
