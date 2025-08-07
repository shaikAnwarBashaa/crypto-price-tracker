import React, { useEffect, useState } from 'react';
import './CryptoList.css';

const CryptoList = () => {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [loading, setLoading] = useState(true); // ⏳ NEW

  const currencySymbols = {
    usd: '$',
    inr: '₹',
  };

  useEffect(() => {
    setLoading(true); // Start loading
    fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}`)
      .then(res => res.json())
      .then(data => {
        setCoins(data);
        setLoading(false); // Stop loading after data is fetched
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false); // Stop loading on error too
      });
  }, [currency]);

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crypto-container">
      <h2>Live Crypto Prices 💰</h2>

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="currency-select"
      >
        <option value="usd">USD ($)</option>
        <option value="inr">INR (₹)</option>
      </select>

      <input
        type="text"
        placeholder="Search Crypto..."
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* ⏳ Show spinner if loading */}
      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="crypto-list">
          {filteredCoins.map((coin) => (
            <div key={coin.id} className="crypto-card">
              <img src={coin.image} alt={coin.name} />
              <h3>{coin.name} ({coin.symbol.toUpperCase()})</h3>
              <p>{currencySymbols[currency]} {coin.current_price.toLocaleString()}</p>
              <p style={{ color: coin.price_change_percentage_24h >= 0 ? 'green' : 'red' }}>
                {coin.price_change_percentage_24h.toFixed(2)}%
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CryptoList;
