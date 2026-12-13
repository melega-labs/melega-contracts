// Standalone equivalent of the proposed registries/uniswapV2.js 'melegaswap' entry.
// Used only for local testing: copy to projects/<tmp-name>/index.js in a DefiLlama-Adapters checkout and run
//   node test.js projects/<tmp-name>/index.js
const { getUniTVL } = require('../helper/unknownTokens')

const blacklistedTokens = [
  '0x1a515bf4e35AA2DF67109281DE6B3b00Ec37675E',
  '0x963556de0eb8138e97a85f0a86ee0acd159d210b', // MARCO (BSC)
  '0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7', // MARCO (Base)
  '0xD3e28c74177B812d1543A406aD1A97ee3C398AC2', // MARCO (Polygon)
]

const factories = {
  bsc: '0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C',
  base: '0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530',
  polygon: '0x2541DBEa199a22501D75EA141627776Bd4EefC80',
  ethereum: '0x149EE9245E5eD52a89Ea777d19AD3A5D87873680',
}

module.exports = {
  misrepresentedTokens: true,
  methodology: 'Value of the tokens locked in the liquidity pools.',
}

for (const [chain, factory] of Object.entries(factories))
  module.exports[chain] = { tvl: getUniTVL({ factory, useDefaultCoreAssets: true, blacklistedTokens }) }
