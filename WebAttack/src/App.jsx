import { useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

ModuleRegistry.registerModules([AllCommunityModule]);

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

    const [columns] = useState([
    { field: "Id", headerName: "ID" },
    { field: "Name", headerName: "Attack Name" },
    {field:"Description", headerName:"Description"},
    {field:"x_mitre_platforms",headerName:"x_mitre_platforms"},
    {field:"x_mitre_detection",headerName:"x_mitre_detection"},
    {field:"phase_name",headerName:"phase_name"}
   ]);

  return (
    <div>
      <h1>AG Grid Test</h1>

      <div className="ag-theme-quartz" style={{ height: "80vh", width: "100%" }}>
        <AgGridReact rowData={attacks} columnDefs={columns} />
      </div>
    </div>
  );
}

export default App;