import "./App.css";
import data from "./data.js";

function App() {
  let status = data[0].isActive ? "active" : "inactive";

  return (
    <>
      <h1>Extensions Manager</h1>

      <div className="wrapper">
      {data.map(
        (item) => 
          <div className="card">
            <img src={item.logo} alt={item.description} />
            <div className="info">
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              {/* without the bonus for V1 CP2 */}
              {/* <p>{`${item.name} is ${item.isActive ? "active" : "inactive"}`}</p> */}
              {/* with the bonus for V1 CP2 */}
              {item.isActive && <p className="status">Active</p>}
            </div>
          </div>
        
      )
        };
        </div>
      </>
  )
}

export default App;
