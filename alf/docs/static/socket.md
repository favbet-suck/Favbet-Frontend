# Socket

Was rewrited old socket architecture. The main difference between the new architecture and the old, that's new architecture give opportunity to listen only needed messages, and new socket do not affect renders at all. New socket can manage messages and call callbacks, that's it.

Now we have this files:
- ```SocketClient``` - in this file implemented all socket logic as a class. 
- ``` socketInstance``` and ```bulletInstance``` - instances of ```SocketClient``` them tune it for different connections.
- ```context``` - provide instances down
- ``` useSocket``` and ```useBullet``` - get instance and provide his API like ```send, subscribe, unsubscribe``` methods for more comfortable usage in code.

Now, if we want just send message to socket, we do same thing as before:

```
import { useSocket } from '@namespace/socket';
...
const [socketSend] - useSocket();
...
await socketSend({ cmd: 'get-user });
...
```

Send function return promise, so you can use it like REST requests, as before.

But if you want to receive messages, you must use ```subscribe``` method. This method provides you next logic: 

- you push subscriber instance to ```SocketClient```
- when ```SocketClient``` get message from socket, it iterate his subscribers array and check, which subscriber need this message, and call subscriber callback, if message type valid for this subscriber. 

For example:

```
import { useBullet } from '@namespace/socket';
...
const [, bulletSubscribe, bulletUnsubscribe] - useBullet();
...
useEffect(() => {
    bulletSubscribe({
      name: 'line-bullet', // subscriber name, it's uniq so when you push subscriber with same name, old will be removed
      types: ['outcome.update_list'], // types of messages that this subscriber want to get
      message: { subscribe_multiline: [{}] }, // init message for subscriber
      callback: (message) => {
        // this callback will be called only when socket client get message with 'outcome.update_list' type
      }
    });

    return () => bulletUnsubscribe('line-bullet'); // remove subscriber with unmount of feature
  }, []);
```

It was main functionality. New architecture have few more details.

1) ```types``` field of subscriber compared with next message fields in ```SocketClient```:
 - ```message.type```
 - ```message.cid```
 - ```Object.keys(mes.data)[0]```
 - ```types === 'all'```
Types ```all``` give opportunity to listen all messages, but it is not recommended. 

2) ```SocketClient``` - send ping messages by himself

3) ```SocketClient``` has ```beforeConnectionOpenMessages``` field, this messages was sent before connection up, so they will be resent when connection up also with init messages, and will be cleared after that. Works only first time when connection up.

4) Subscribers init messages also sends when socket open event called, together with initMessages form ```SocketClient```

4) ```SocketClient``` has few settings that can be set in ```socketInstance``` or ```bulletInstance```

    - ```url``` -  url of connection

    - ```connectionHandler = () => {}``` - custom connection handler, for open, close, error events

    - ```isOkPing = false``` - ping has 2 types, you can switch them

    - ```withCid = true``` - add cid and cmd to message or not

    - ```messages = []``` - init messages that sends when socket onopen handler is called

    - ```pingDelay = 50000``` - delay for ping messages

    - ```socketParams = {}``` - additional params for ```reconnecting-websocket```

Also added opportunity to provide socket methods to our actions, for example:

```
import { useSocket } from '@namespace/socket';
...
const [socketSend] - useSocket();
...
const additionalActionsAPI = useMemo(() => ({ socketSend }), []);

  const [state, dispatch] = useReducer(memoReducers, initialState);

  const actions = useActions(
    types,
    dispatch,
    actionCreators,
    additionalActionsAPI
  );
```

```additionalActionsAPI``` - is new argument in ```useActions```. It is put in to actions in ```applyMiddleware```, so if you need to provide some special API to actions you can use it.

```
[i18nTypes.SET_LANGUAGE]: (dispatch, { socketSend }) => async (language) => {
```

All socket logic like ```useLineBullet``` ```useBalanceBullet``` and other was rewrited on new architecture.

In this mr also changed set language request from rest to socket message;
