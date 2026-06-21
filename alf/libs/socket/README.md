# Socket

- [Instances](#instances)
- [Utils](#utils)

## SocketClient

In client implemented all socket logic as a class.

`Incoming props`

- `url` - url of connection
- `connectionHandler` - custom connection handler, for open, close, error events
- `isOkPing` - turns on/off ping
- `withCid` - add cid and cmd to message
- `messages` - init messages that sends when socket onopen handler is called
- `pingDelay` - delay for ping messages
- `socketParams` - additional params
- `maxReconnectionAttempts` - max number of connection attempts

Subscribe method provides you next logic:

- you push subscriber instance to `SocketClient`
- when `SocketClient` receives a message from a socket, it iterates through its array of subscribers and checks which subscriber needs the message. After that it's calls the subscriber's callback if the message type is valid for that subscriber.

`types` field of subscriber compared with next message fields in `SocketClient`:

- `message.type`
- `message.cid`
- `Object.keys(mes.data)[0]`
- `types === 'all'`
  Types `all` give opportunity to listen all messages, but it is not recommended.

`SocketClient` - send ping messages by himself

`SocketClient` has `beforeConnectionOpenMessages` field, this messages was sent before connection up, so they will be resent when connection up also with init messages, and will be cleared after that. Works only first time when connection up.

Subscribers init messages also sends when socket open event called, together with initMessages form `SocketClient`

## Instances

Instances use `SocketClient` instance for working with different connections.

### Socket

/socket connection

- `socketSend` - send message to socket
- `socketSubscribe` - wait for some messages from socket
- `socketUnsubscribe` - stop listening some socket messages
- `socketConnect` - connect to socket

### Bullet

/bullet connection

- `bulletSend` - send message to bullet
- `bulletSubscribe` - wait for some messages from bullet
- `bulletUnsubscribe` - stop listening some bullet messages
- `bulletConnect` - connect to bullet

## Examples:

```
import { socketSend } from '@namespace/socket';
...
await socketSend({
  cmd: 'accounting/password_recovery/set_new_password',
  data: {
    token,
    password: newPassword
  }
})
...
```

```
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
...
useEffect(() => {
  if (userId && isPreWagerBonusesEnabled) {
    socketSubscribe({
      name: BS_BONUSES_NOTIFICATION_TYPES.PROPOSED,
      types: [BS_BONUSES_NOTIFICATION_TYPES.PROPOSED],
      callback: ({ data, event }) =>
        SET_PWB_NOTIFICATIONS({ type: event, data })
    });

    socketSubscribe({
      name: BS_BONUSES_NOTIFICATION_TYPES.WAGERED,
      types: [BS_BONUSES_NOTIFICATION_TYPES.WAGERED],
      callback: ({ data, event }) =>
        SET_PWB_NOTIFICATIONS({ type: event, data })
    });
  }

  return () => {
    socketUnsubscribe('preWagerBonusProposed');
    socketUnsubscribe('preWagerBonusWagered');
  };
}, [SET_PWB_NOTIFICATIONS, userId]);
...
```

## Utils

### throttleEvents

Util for merge few events in one array and process them together in reducer.

`Incoming props`

- `callback`
- `delay`
