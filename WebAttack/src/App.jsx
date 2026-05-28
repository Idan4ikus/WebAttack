import './App.css'
import { GetAll } from "../../backend/DataReader.js";
function App() {
  return (
  <div>
    <h1>Hello World!</h1>
    <p>hiiii</p>
    <div>
      <GetAll />
    </div>
  </div>);
}


export default App
