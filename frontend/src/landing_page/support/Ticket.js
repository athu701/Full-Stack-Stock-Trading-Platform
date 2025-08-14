import React from "react";


function Ticket() {
    return (  
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className="fs-2">
                    To create a Ticket, select a relevant topic
                </h1>
            </div>
            <div className="row">
             <div className="col-4 p-5 mt-2 mb-2">
                <h4 className="">
                    <i class="fa-solid fa-circle-plus"></i>  Account Opening
                </h4>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Open demat account</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Minor demat account</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>NRI demat account</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Commodity</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Dematerialisation</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Fund transfer</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>MTF</a><br/>
                <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Referral program</a><br/>
            </div>
             <div className="col-4 p-5 mt-2 mb-2">
                <h4 className="">
                    <i class="fa-solid fa-circle-plus"></i>Support

                </h4>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Contact us</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Support portal</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>How to file complaint?</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Status of your complaints</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Bulletin</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Circulars</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Z-Connect blog</a><br/>
                    <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Download   </a><br/>    
                </div>
             <div className="col-4 p-5 mt-2 mb-2">
                <h4 className="">
                    <i class="fa-solid fa-circle-plus"></i> Company
                </h4>
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>About</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Philosophy</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Press and media</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Careers</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Zerodha Cares (CSR)</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Zerodha tech</a><br/> 
                     <a href=""style={{textDecoration:"none",lineHeight:"2.5"}}>Open source</a><br/> 

            </div>
            </div>
        </div>
    );
}


export default Ticket;