import React from "react";

function Hero() {
    return (
        <div className="container-fluid " id="supportHero">
            <div className="p-5 mt-5" id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="">Track Tickets</a>
            </div>
             <div className="row mb-5" id="colSpace">
                <div className="col-6">
                    <h1 className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
                    <input style={{height:"40%"}} placeholder="Eg. how do I activate F&O"/><br/>
                        <a href="">1. Track account opening</a>
                        <a href="">2. Track segment activation</a>
                        <a href="">3. Intraday margins</a>
                        <a href="">4. Kite user manual</a>
                </div>
                <div className="col-6">
                    <h1 className="fs-3">Featured</h1>
                    <a href="">1. Exclusion of F&O contracts on 8 securities from August 29, 2025</a><br/>
                    <a href="">2. Revision in expiry day of Index and Stock derivatives contracts</a>
                    
                </div>
            </div>
        </div>
      );
}

export default Hero;