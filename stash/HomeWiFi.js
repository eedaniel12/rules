// Stash 5.0+: switch outbound mode on network changes.
// Configure the home SSID in event.script.argument.
const homeSSID = typeof $argument === 'string' ? $argument : '';

try {
  if ($event.name === 'network-changed') {
    const { ssid, interface: iface } = $event.data || {};
    if (!homeSSID) {
      throw new Error('Missing home SSID argument');
    }
    const targetMode = iface === 'wifi' && ssid === homeSSID ? 'direct' : 'rule';
    const currentMode = await $stash.outboundMode();
    if (currentMode !== targetMode) {
      const ok = await $stash.setOutboundMode(targetMode);
      if (!ok) throw new Error('Failed to set outbound mode: ' + targetMode);
      console.log('[HomeWiFi] ' + currentMode + ' -> ' + targetMode);
    }
  }
} catch (error) {
  console.log('[HomeWiFi] ' + error);
} finally {
  $done();
}
