import "./App.css";
import data from "./data.js";

function App() {
  let status = data[0].isActive ? "active" : "inactive";

  return (
    <>
      <h1>Extensions Manager</h1>

      <div className="card">
        <img src={data[0].logo} alt={data[0].description} />
        <div className="info">
          <h2>{data[0].name}</h2>
          <p>{data[0].description}</p>
          <p>{`${data[0].name} is ${status}`}</p>
          </div>
      </div>
      </>
  )
}

export default App;
