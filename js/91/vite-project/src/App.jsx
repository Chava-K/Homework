import { Component } from 'react'
import './App.css'

class App extends Component {

  state = {
    current: '',
    operator: '',
    previous: ''
  }

  saveNumber = (num) => {
    this.setState((prevState) => ({
      current: prevState.current + num.toString()
    }));
  };

  saveOperator = (op) => {
    this.setState((prevState) => ({
      operator: op,
      previous: parseFloat(prevState.current),
      current: ''
    }));
  };

  calculate = () => {
    const { operator, current, previous } = this.state;
    const currentNum = parseFloat(current);
    let result = 0;

    if (operator === '+') {
      result = previous + currentNum;
    } else if (operator === '-') {
      result = previous - currentNum;
    }

    this.setState({
      current: result.toString(),
      operator: '',
      previous: null
    });
  };

  clear = () => {
    this.setState({
      current: '', previous: '',
      operator: ''
    });
  }

  render() {

    const { current, previous } = this.state;

    return (
      <>
        <div>
          <input type="number" value={current || previous} placeholder='0' readOnly />
        </div>
        {<button onClick={() => this.saveNumber(0)}>0</button>}
        <button onClick={() => this.saveNumber(1)}>1</button>
        <button onClick={() => this.saveNumber(2)}>2</button>
        <button onClick={() => this.saveNumber(3)}>3</button>
        <button onClick={() => this.saveNumber(4)}>4</button>
        <button onClick={() => this.saveNumber(5)}>5</button>
        <button onClick={() => this.saveNumber(6)}>6</button>
        <br />
        <button onClick={() => this.saveNumber(7)}>7</button>
        <button onClick={() => this.saveNumber(8)}>8</button>
        <button onClick={() => this.saveNumber(9)}>9</button>
        <button onClick={() => this.saveOperator('+')}>+</button>
        <button onClick={() => this.saveOperator('-')}>-</button>
        <button onClick={this.calculate}> =</button>
        <button onClick={this.clear}>C</button >
      </>
    )
  }
}

export default App
