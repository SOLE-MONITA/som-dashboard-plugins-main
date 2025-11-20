const random = require('../../lib/random');
const {
  generateRandomAgent,
  generateRandomSom,
  generateRandomState,
  generateRandomChecksum,
} = require('../../shared-utils');

function generateRandomNetwork() {
  return {
    broadcast: random.ip(),
    dhcp: random.boolean(),
    ip: random.ip(),
    metric: random.int(1, 100),
    netmask: random.ip(),
    type: random.choice(['ipv4', 'ipv6']),
  };
}

function generateRandomInterface() {
  return {
    name: `name${random.int(0, 9999)}`,
  };
}

function generateDocument(params) {
  // https://github.com/som/som-indexer/pull/744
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
