import React from "react";

function Universe({ imgSrc, description }) {
  return (
    <div className="col-lg-3 col-sm-6">
      <a href="" style={{textDecoration:"none",color: "black"}}><img src={imgSrc} alt="logo" style={{width:"50%"}} className="mx-auto d-block"/>
      <p>{description}</p></a>
    </div>
  );
}

export default Universe;