# DefiLlama integration

MelegaSwap is **already listed** on DefiLlama: https://defillama.com/protocol/melegaswap.
- Listing: BSC only.
- Adapter: the `'melegaswap'` entry in [`registries/uniswapV2.js`](https://github.com/DefiLlama/DefiLlama-Adapters/blob/main/registries/uniswapV2.js).
- A separate new adapter was proposed earlier (DefiLlama-Adapters#21626). It was closed as a duplicate of that listing.

So the correct contribution is to **extend the existing registry entry** with the other chains, not to add a new adapter.

| File | Purpose |
|---|---|
| [`registry-entry.js`](registry-entry.js) | Replacement for the `'melegaswap'` entry in `registries/uniswapV2.js` |
| [`adapter.local-test.js`](adapter.local-test.js) | Standalone equivalent used for the local test |
| [`PR_DESCRIPTION.md`](PR_DESCRIPTION.md) | Ready-to-paste PR title and body |

## Submit
1. From a GitHub account that is **not** `meleganza`, fork `DefiLlama/DefiLlama-Adapters`.
2. Replace the `'melegaswap'` block in `registries/uniswapV2.js` with `registry-entry.js`.
3. Run `node test.js registries/uniswapV2.js`, or test the standalone file as described in it.
4. Open the PR using `PR_DESCRIPTION.md`.
