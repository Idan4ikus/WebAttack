import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [attacks, setAttacks] = useState([]);

  useEffect(function () {
    async function loadAttacks() {
      const response = await fetch("http://localhost:3000/attacks");
      const data = await response.json();

      console.log(data);

      setAttacks(data);
    }

    loadAttacks();
  }, []);

  const rows = [];

  for (let i = 0; i < attacks.length; i++) {
    rows.push(
      <tr key={attacks[i].Id}>
        <td>{attacks[i].Id}</td>
        <td>{attacks[i].Name}</td>
        <td>{attacks[i].Description}</td>
      </tr>
    );
  }

  return (
    <div>
      <h1>Attacks</h1>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

export default App;