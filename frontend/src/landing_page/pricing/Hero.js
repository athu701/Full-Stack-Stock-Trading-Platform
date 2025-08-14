import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-4">
          Free investments and flat Rs.20 traday and F&O trades
        </h3>
      </div>
      <div className="row p-5 mt-5">
        <div class="col-lg-3 col-md-2 col-sm-12">
          <img src="media\images\pricingEquity.svg" alt="Rs. 0" />
          <h1 className="fs-3">Free equity delivery</h1>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div class="col-lg-3 col-md-2 col-sm-12">
          <img src="media\images\intradayTrades.svg" alt="Rs 20" />
          <h1 className="fs-3">Intraday and F&O trades</h1>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div class="col-lg-3 col-md-2 col-sm-12">
          <img src="media\images\pricingEquity.svg" alt="Rs. 0" />
          <h1 className="fs-3">Free direct MF</h1>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
