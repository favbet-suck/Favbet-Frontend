/* eslint-disable */
const response = {};

class WebSocket {
  constructor() {
    setTimeout(() => {
      if (this.listeners.open) {
        this.listeners.open();
      }
    }, 10);
  }

  static OPEN = 1;
  static CLOSING = 2;

  readyState = 1;

  listeners = {};

  static setResponse(mes, res) {
    response[encodeURI(JSON.stringify(mes))] = res;
  }

  addEventListener = (key, cb) => {
    this.listeners[key] = cb;
  };

  removeEventListener = (key) => {
    delete this.listeners[key];
  };

  send = async (mes) => {
    await new Promise((res) => {
      setTimeout(() => {
        if (this.listeners.message) {
          const parsedMes = JSON.parse(mes);
          this.listeners.message({
            data: JSON.stringify({
              cid: parsedMes.cid,
              ...(response[encodeURI(mes)] || {})
            })
          });
        }
        res();
      }, 10);
    });
  };
}

global.WebSocket = WebSocket;
