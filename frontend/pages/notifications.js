import React from 'react';
import { useEffect } from 'react';

const Notifications = () => {
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  const showNotification = () => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Time's up! Take a break.");
    }
  };

  return (
    <div>
      <h2>Notifications</h2>
      <button onClick={showNotification}>Show Notification</button>
    </div>
  );
};

export default Notifications;