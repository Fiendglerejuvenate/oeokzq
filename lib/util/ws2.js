// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
'use strict'

const _findLast = require('lodash/findLast')

/**
 * Resolves the message payload; useful for getting around sequence numbers
 *
 * @param {Array} msg - message to parse
 * @returns {Array} payload - undefined if not found
 */
module.exports = (msg = []) => {
  return _findLast(msg, i => Array.isArray(i))
}
