import React from "react";
import { Link } from "react-router-dom"; 

function Notfound() {
    return ( 
        <div className="container p-5 mb-10">
            <div className="row text-center">
                <img src="media/images/homeHero.png" alt="Hero Img" className="mb-5"/>
                <h1 className="mt-5">404 Not found</h1>
                <p>Sorry, the Page you are looking for does not exist.</p>
                <Link to='/'>
                <button className="p-2 btn btn-primary fs-5 mb-5"style={{width:"20%",margin:"0 auto"}}>Back to Home</button>
                </Link>
            </div>
        </div>
     );
}

export default Notfound;