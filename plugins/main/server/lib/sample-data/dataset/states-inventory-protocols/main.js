const random = require('../../lib/random');
const {
  generateRandomAgent,
  generateRandomSom,
  generateRandomState,
  generateRandomChecksum,
} = require('../../shared-utils');

function generateRandomNetwork() {
  return {
    dhcp: random.boolean(),
    gateway: random.ip(),
    metric: random.int(0, 1000),
    type: random.choice(['Ethernet', 'WiFi', 'VPN', 'Bluetooth', 'Cellular']),
  };
}

function generateRandomInterface() {
  return {
    name: `interface${random.int(0, 100)}`,
  };
}

function generateDocument(params) {
  return {
    agent: generateRandomAgent(),
    checksum: generateRandomChecksum(),
    network: generateRandomNetwork(),
    interface: generateRandomInterface(),
    state: generateRandomState(),

    som: generateRandomSom(params),
  };
}

module.exports = {
  generateDocument,
};
