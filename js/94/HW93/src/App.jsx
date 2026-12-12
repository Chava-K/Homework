import { useState } from "react";


export default function App() {
  const [state, setState] = useState({
    backgroundColor: '#FF0000',
    textColor: '#00FF00',
    font: 'cursive'
  });

  const handleChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }
  const style = {
    backgroundColor: state.backgroundColor, color: state.textColor,
    fontFamily: state.font
  }

  return (

    <div style={style}>
      <form>
        color: <input type="color" value={state.textColor}
          name="textColor" onChange={handleChange} />
        background color: <input type="color"
          value={state.backgroundColor} name="backgroundColor" onChange={handleChange} />
        font <select value={state.font} name="font" onChange={handleChange}>
          <option value="serif">serif</option>
          <option value="sans-serif">sans-serif</option>
          <option value="monospace">monospace</option>
          <option value="fantasy">fantasy</option>
        </select>
      </form>
      <h1 >PCS</h1>
    </div>

  )
}
