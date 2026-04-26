import React, { useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [sessionId, setSessionId] = useState(null);
  const [duration, setDuration] = useState(0);
  const [distractions, setDistractions] = useState(0);

  const startSession = async () => {
    const response = await axios.post('/sessions/start', { userId: 'user123', duration: 0 });
    setSessionId(response.data.session._id);
  };

  const stopSession = async () => {
    await axios.post(`/sessions/stop/${sessionId}`, { duration });
    setSessionId(null);
  };

  const logDistraction = async () => {
    if(sessionId) {
      await axios.post(`/sessions/log/${sessionId}`);
      setDistractions(distractions + 1);
    }
  };

  return (
    <div>
      <h1>FocusFlow</h1>
      <button onClick={startSession}>Start Session</button>
      <button onClick={stopSession} disabled={!sessionId}>Stop Session</button>
      <button onClick={logDistraction} disabled={!sessionId}>Log Distraction</button>
      <p>Session ID: {sessionId}</p>
      <p>Duration: {duration} minutes</p>
      <p>Distractions: {distractions}</p>
    </div>
  );
};

export default Home;