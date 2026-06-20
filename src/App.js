import "./CSS/App.css"
import { useState } from "react";
import buildings from "./data";
import Table from "./components/Table"
import Chart from "./components/chart";
function App() {
  const [dataTable, setDataTable] = useState(buildings);

  return (
    <div className="App">
      <h3>Самые высокие здания и сооружения</h3>
      <Chart data={dataTable}/>
      <Table
        data={dataTable}
        fullData={buildings}
        amountRows="15"
        filtering={setDataTable}
        onResetFilters={setDataTable}
      />
    </div>
  );
}

export default App;
