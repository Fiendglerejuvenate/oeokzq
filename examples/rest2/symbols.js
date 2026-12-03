// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
'use strict'

const { RESTv2 } = require('../../index')
const { debug } = require('../util/setup')

async function execute () {
  const rest = new RESTv2({
    transform: true
  })
  debug('fetching symbol list...')

  const symbols = await rest.symbols()

  debug('read %d symbols', symbols.length)
  debug('%s', symbols.map(s => `t${s.toUpperCase()}`).join(', '))
}

execute()
