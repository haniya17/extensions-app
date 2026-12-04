import "./App.css";
import data from "./data.js";
import Card from "./components/Card.jsx";

function App() {
  // V1 CP1
  // let status = data[0].isActive ? "active" : "inactive";

  return (
    <>
      <h1>Extensions Manager</h1>

      <div className="wrapper">
      {data.map(
        (item) => 
          <Card title={item.name} description={item.description} image={item.logo} status={item.isActive} />
      )
        };
        </div>
      </>
  )
}

export default App;
