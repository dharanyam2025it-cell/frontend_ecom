
function Prcing() {
  return (
    <div className="pricing-container">

      <h1>Charges</h1>

      <p className="pricing-subtitle">
        List of all charges and taxes
      </p>

      <div className="pricing-cards">

        <div className="pricing-card">

          <img
            src="https://zerodha.com/static/images/pricing-eq.svg"
            alt="Equity delivery"
          />

          <h2>Free equity delivery</h2>

          <p>
            All equity delivery investments (NSE, BSE),
            are absolutely free — ₹ 0 brokerage.
          </p>

        </div>

        <div className="pricing-card">

          <img
            src="https://zerodha.com/static/images/other-trades.svg"
            alt="Intraday and F&O"
          />

          <h2>Intraday and F&O trades</h2>

          <p>
            Flat ₹ 20 or 0.03% (whichever is lower)
            per executed order on intraday trades
            across equity, currency, and commodity trades.
            Flat ₹20 on all option trades.
          </p>

        </div>

        <div className="pricing-card">

          <img
            src="https://zerodha.com/static/images/pricing-eq.svg"
            alt="Direct mutual funds"
          />

          <h2>Free direct MF</h2>

          <p>
            All direct mutual fund investments are
            absolutely free — ₹ 0 commissions
            and DP charges.
          </p>

        </div>

      </div>

    </div>
  )
}

export default Prcing
