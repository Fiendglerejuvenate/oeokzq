// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
'use strict'

const _isFunction = require('lodash/isFunction')

const isClass = (f) => {
  return (
    (_isFunction(f)) &&
    (/^class\s/.test(Function.prototype.toString.call(f)))
  )
}

module.exports = isClass
