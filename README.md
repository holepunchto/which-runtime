# which-runtime

Detect if you are in Bare or Node and which os etc

```
npm install which-runtime
```

## Usage

```js
import {
  runtime, // bare, node, or browser
  platform, // the platform string, ie darwin, win32, etc
  arch, // which arch, arm64, ia32, x64 etc
  isBrowser,
  isBare,
  isBareKit, // a Bare Kit worklet on iOS, Android or watchOS, or any with the BareKit global
  isNode,
  isLinux,
  isWindows,
  isMac,
  isIOS,
  isAndroid
} from 'which-runtime'
```

## License

Apache-2.0
