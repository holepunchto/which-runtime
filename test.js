const test = require('brittle')
const which = require('.')

test('basic exports', function (t) {
  t.is(typeof which.runtime, 'string')
  t.is(typeof which.platform, 'string')
  t.is(typeof which.arch, 'string')
  t.is(typeof which.isBare, 'boolean')
  t.is(typeof which.isBareKit, 'boolean')
  t.is(typeof which.isPear, 'boolean')
  t.is(typeof which.isNode, 'boolean')
  t.is(typeof which.isBrowser, 'boolean')
  t.is(typeof which.isWindows, 'boolean')
  t.is(typeof which.isLinux, 'boolean')
  t.is(typeof which.isMac, 'boolean')
  t.is(typeof which.isIOS, 'boolean')
  t.is(typeof which.isAndroid, 'boolean')
  t.is(typeof which.isElectron, 'boolean')
  t.is(typeof which.isElectronRenderer, 'boolean')
  t.is(typeof which.isElectronWorker, 'boolean')
})

test('runtime detection', function (t) {
  // eslint-disable-next-line eqeqeq
  if (typeof Bare != 'undefined') {
    t.is(which.runtime, 'bare')
    t.is(which.isBare, true)
    t.is(which.isNode, false)
  } else {
    t.is(which.runtime, 'node')
    t.is(which.isBare, false)
    t.is(which.isNode, true)
  }
})

test('platform detection', function (t) {
  const platforms = ['win32', 'linux', 'darwin', 'ios', 'ios-simulator', 'android']
  t.ok(platforms.includes(which.platform) || which.platform === 'unknown')

  // Only one of these should be true at a time (or none if unknown platform)
  const platformFlags = [which.isWindows, which.isLinux, which.isMac, which.isIOS, which.isAndroid]
  const trueCount = platformFlags.filter(Boolean).length
  t.ok(trueCount <= 1, 'at most one platform flag should be true')
})

test('bare kit detection', { skip: typeof Bare !== 'undefined' }, function (t) {
  const IPC = {}
  t.is(load({ platform: 'ios', IPC }).isBareKit, true, 'ios')
  t.is(load({ platform: 'android', IPC }).isBareKit, true, 'android')
  t.is(load({ platform: 'watchos', IPC }).isBareKit, true, 'watchos')
  t.is(load({ platform: 'android', IPC: null }).isBareKit, false, 'the bare cli on android')
  t.is(load({ platform: 'darwin', IPC }).isBareKit, false, 'a desktop worker')
  t.is(load({ platform: 'linux', IPC }).isBareKit, false, 'a desktop worker on linux')
  t.is(
    load({ platform: 'ios', IPC, Thread: { isMainThread: false } }).isBareKit,
    false,
    'a worker thread'
  )
  t.is(load({ platform: 'darwin', IPC: null }, {}).isBareKit, true, 'the BareKit global')
})

function load(bare, barekit) {
  global.Bare = { arch: 'arm64', version: 'v1.40.2', Thread: { isMainThread: true }, ...bare }
  if (barekit) global.BareKit = barekit
  delete require.cache[require.resolve('.')]
  try {
    return require('.')
  } finally {
    delete global.Bare
    delete global.BareKit
    delete require.cache[require.resolve('.')]
  }
}
