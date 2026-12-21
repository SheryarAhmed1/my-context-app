import { useState } from 'react';
import { CityContext, CountryContext } from './CityContext';
import GrandChild from './GrandChild';
import Child from './Child';

function App() {
  const [city, setCity] = useState('Islamabad');

  return (
    <CountryContext value="Pakistan">
      <CityContext value={{ city, setCity }}>
        <h1>This is App Component</h1>
        <Child />
      </CityContext>
    </CountryContext>
  );
}

export default App