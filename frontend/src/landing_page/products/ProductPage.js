import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductPage() {
    const items = [
        {imgSrc:"media/images/zerodhaFundhouse (1).png",description:"Our asset management venture that is creating simple and transparent index funds to help you save for your goals."},
        {imgSrc:"media/images/sensibullLogo.svg",description:"Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more."},
        {imgSrc:"media/images/streakLogo.png",description:"Systematic trading platform that allows you to create and backtest strategies without coding."},
        {imgSrc:"media/images/smallcaseLogo (1).png",description:"Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs."},
    ];
    return ( 
        <div>
            <Hero/>
            <LeftSection
             imageURL="media/images/kite.png"
             productName="Kite"
             ProductDesription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
             tryDemo
             learnMore
             googlePlay
             appStore
             />
             <RightSection
             imageURL="media/images/console.png"
             productName="Console"
             ProductDesription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.Learn more "
             learnMore
             />
             <LeftSection
             imageURL="media/images/coin.png"
             productName="Coin"
             ProductDesription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
             tryDemo
             learnMore
             googlePlay
             appStore
             />
            <RightSection
             imageURL="media/images/kiteconnect.png"
             productName="Kite Connect API"
             ProductDesription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
             learnMore
             />
             <LeftSection
             imageURL="media/images/varsity.png"
             productName="Varsity mobile"
             ProductDesription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
             tryDemo
             learnMore
             googlePlay
             appStore
             />
             <p>Want to know more about our technology stack? Check out the <a href="" style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</p>
             <div className="row mb-5">
                {items.map((item, idx) => (
                <Universe imgSrc={item.imgSrc} description={item.description} />
                ))}
            </div>
                <button className="p-2 btn btn-primary fs-5 mt-3 mx-auto d-block"style={{width:"20%",margin:"0 auto"}}>Sign Up for free </button>
        </div>
     );
}

export default ProductPage ;