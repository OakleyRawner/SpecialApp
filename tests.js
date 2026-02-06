const wsUri = "ws://127.0.0.1";
const websocket = new WebSocket(wsUri);

websocket.addEventListener("open", () =>{
    log("Connected");
    pingInterval = setInterval(() => {
        log('Sent: ping: ${counter}');
        websocket.send("ping");
    }, 1000);
});

websocket.addEventListener("error", (e) => {
    log('error');
});