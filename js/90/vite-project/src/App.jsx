  import { Component } from 'react';
import './App.css'
//import Weather from './Weather';

class App extends Component() {
  state = { zip: '11210' };
  weather = {};

  async fetchWeather() {
    try {
      const apiKey = '4d940566413cbb48ddbe156f2b502364';
      const r = await fetch(`https://api.openweathermap.org/data/2.5/weather?zip=${this.state.zip},US&appid=${apiKey}&units=imperial&lang=he`);
      const weatherData = await r.json();

      if (!r.ok) {
        throw new Error(`${r.status} - ${r.statusText} - ${weatherData.message}`);
      }

      console.log(weatherData);

      this.setState({
        weather: {
          name: weatherData.name,
          temperature: weatherData.main.temp,
          description: weatherData.weather[0].description,
          icon: `https://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`

        }

      })
      // locationElem.text(weatherData.name);
      // tempElem.text(weatherData.main.temp);
      // descriptionElem.text(weatherData.weather[0].description);
      // icon.attr('src', `https://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`);
    } catch (e) {
      console.error('oops', e);
      // $('#error').text(e.message);
      // noWeather.show();
      // hasWeather.hide();
    }

  }
  componentDidMount() {
    this.fetchWeather();
  }
  render() {
    const { zip, weather: { name, temperature, description, icon } } = this.state;
    return (
      <>
        <div className="container text-center">
          <div className="row justify-content-end">
            <div className="col-3 col-md-2">
              <input className="form-control" id="zip"
                value={zip} readOnly />
            </div>
          </div>

          <div className="no-weather">
            <h5 id="error" className="text-danger"></h5>
            <h2>enter a zip to see weather</h2>
          </div>

          <div className="row has-weather">
            <div>The weather in {name}</div>
            {<img id="icon" src={icon} className=" m-auto" />}
            <div>{temperature} and {description}</div>
          </div>
        </div>

        {/* <Weather zip="11210"></Weather> */}
      </>
    )
  }
}

export default App
