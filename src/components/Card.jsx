import React from "react";

function Card({title, description, image, status}) {
    return (
        <div className="card">
            <img src={image} alt={description} />
            <div className="info">
              <h2>{title}</h2>
              <p>{description}</p>
              {/* without the bonus for V1 CP2 */}
              {/* <p>{`${item.name} is ${item.isActive ? "active" : "inactive"}`}</p> */}
              {/* with the bonus for V1 CP2 */}
              {status && <p className="status">Active</p>}
            </div>
          </div>
    )
}

export default Card;