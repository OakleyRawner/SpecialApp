// client.js (Standalone Desktop Version)
const wsUri = "ws://127.0.0.1:8080/";
const websocket = new WebSocket(wsUri);

websocket.onopen = () => {
  console.log("CONNECTED TO SERVER");
  // We send the first ping
  websocket.send("ping");
  
  // Setup the interval to ping every 5 seconds
  setInterval(() => {
    console.log("SENT: ping");
    websocket.send("ping");
  }, 5000);
};

websocket.onmessage = (e) => {
  console.log(`RECEIVED FROM SERVER: ${e.data}`);
};

websocket.onclose = () => {
  console.log("DISCONNECTED");
};

websocket.onerror = (e) => {
  console.error("WEB_SOCKET ERROR:", e);
};