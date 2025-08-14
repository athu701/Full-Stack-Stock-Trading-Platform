
import React from "react";

function RightSection({imageURL,productName,ProductDesription,learnMore}) {

    return ( 
        <div className="row">
            <div className="col-6 p-5 mt-5">
                <h1>{productName}</h1>
                <p>{ProductDesription}</p>
                <div>
                <a href={learnMore} style={{marginLeft:"50px"}}>Learn More</a>
                </div>
            </div>
            <div className="col-1 p-5"></div>
              <div className="col-5 p-5">
                <img src={imageURL} alt="image"/>
            </div>
        </div>
     );
}

export default RightSection;