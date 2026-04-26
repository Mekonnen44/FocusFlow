import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';

const Analytics = () => {
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    const fetchAnalytics = async () => {
      // Sample data, replace with actual API call to fetch stats
      const response = await axios.get('/sessions/analytics');
      setChartData({
        labels: response.data.map(session => new Date(session.date).toLocaleDateString()),
        datasets: [{
          label: 'Focus Duration',
          data: response.data.map(session => session.duration),
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1
        }]
      });
    };
    fetchAnalytics();
  }, []);

  return (
    <div>
      <h2>Analytics</h2>
      <Line data={chartData} />
    </div>
  );
};

export default Analytics;
