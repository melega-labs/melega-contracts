# PR: MelegaSwap: add Base, Polygon and Ethereum factories

**Target:** `DefiLlama/DefiLlama-Adapters`, file `registries/uniswapV2.js`, existing entry `'melegaswap'`. The protocol is already listed at https://defillama.com/protocol/melegaswap (BSC only).

## Title
MelegaSwap: add Base, Polygon and Ethereum V2 factories

## Body
MelegaSwap (https://www.melega.finance) is already listed with its BSC V2 factory. This PR adds the same V2 deployment on three more chains to the existing `melegaswap` entry in `registries/uniswapV2.js`.

| Chain | Factory | Router (`router.factory()` returns the factory) |
|---|---|---|
| base | `0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530` | `0x1B30D21354a082EeBC66c4C5E56320759f7994e5` |
| polygon | `0x2541DBEa199a22501D75EA141627776Bd4EefC80` | `0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe` |
| ethereum | `0x149EE9245E5eD52a89Ea777d19AD3A5D87873680` | `0xFF8EBf8edf1C533A02d066f852788773BdCD631C` |

- The factories are verified on Basescan, Polygonscan and Etherscan.
- The MARCO token on Base and Polygon is added to `blacklistedTokens`, matching the BSC treatment already in the entry.
- Methodology is unchanged.
- Arbitrum and Avalanche factories exist but have no pairs, so they are not added.

Address list with explorer links: https://github.com/melega-labs/melega-contracts

### Local test (`node test.js`, 13 Dec 2026)
```
bsc        75.17 k
polygon    885.00
base       176.00
ethereum   10.00
total      76.25 k
```

## Checklist (DefiLlama template)
- Name: MelegaSwap (existing listing)
- Website: https://www.melega.finance
- Chains added: Base, Polygon, Ethereum
