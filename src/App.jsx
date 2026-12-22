import Child from './Child';
import Navbar from './Navbar';

function App() {
  return (
    <div>
      <Navbar />
      <h1 className="p-10 text-2xl">Main App Content</h1>
    <Child />
    </div>
  );
}

export default App;
