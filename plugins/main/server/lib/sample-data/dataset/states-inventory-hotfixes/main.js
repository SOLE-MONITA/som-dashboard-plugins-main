const random = require('../../lib/random');
const {
  generateRandomAgent,
  generateRandomSom,
  generateRandomState,
  generateRandomChecksum,
} = require('../../shared-utils');

function generateRandomPackage() {
  return {
    hotfix: {
      name: `hotfix${random.int(0, 9999)}`,
    },
  };
}

function generateDocument(params) {
  // https://github.com/som/som-indexer/pull/744
  return {
    agent: generateRandomAgent(),
    checksum: generateRandomChecksum(),
    package: generateRandomPackage(),
    state: generateRandomState(),

    som: generateRandomSom(params),
  };
}

module.exports = {
  generateDocument,
};
