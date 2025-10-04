import React, { useEffect, useState } from 'react';
import './CoinGraph.css';

import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios';
import moment from 'moment';
import LineChart from '../Components/LineChart';

const CoinGraph = () => {
  const params = useParams();
  const [chartData, setChartData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://api.coingecko.com/api/v3/coins/${params.id}/market_chart?vs_currency=usd&days=1`)
      .then((res) => {
        setChartData({
          labels: res.data.prices.map((data) => moment(data[0]).format('LT')),
          datasets: [
            {
              label: "Price Variation (in US Dollar)",
              data: res.data.prices.map((data) => data[1]),
              backgroundColor: '#AA56C8',
              borderColor: '#36E76E',
              borderWidth: 1,
              pointStyle: 'line'
            }
          ]
        });
      })
      .catch((err) => console.error(err));
  }, [params.id]);

  return (
     <div className="chart-coin">
      <h1 className="graph-title">{params.id} Price Variation in last 24hr</h1>
      {chartData && <LineChart data={chartData} />}
      <p className="back-btn" onClick={() => navigate(-1)}>Go Back</p>
    </div>
  );
};

export default CoinGraph;
