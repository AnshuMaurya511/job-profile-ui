import { Bookmark } from "lucide-react";

import React from 'react'

const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="top">
          <div>
            <img
              src= {props.brandLogo}
              alt=""
            />
          </div>
          <button id="btn">
            Save <Bookmark size={15} />
          </button>
        </div>
        <div className="center">
          <h2>
            {props.brandName} <span> {props.timePeriod} </span>
          </h2>
          <h3>{props.job} </h3>
          <div className="tag">
            <h3>{props.tag1}</h3>
            <h3>{props.tag2}</h3>
          </div>
        </div>
        <div className="bottom">
          <h3>{props.rate}
            <span>{props.location}, India</span>
          </h3>

          <button>Apply now</button>
        </div>
      </div>
    </div>
  )
}

export default Card


