# Verification

Checked on **13 December 2026** (Europe/Rome).

## Method

1. **Origin.** The address comes from Melega's own deployment records and chain configuration.
2. **Existence.** `eth_getCode` against a public RPC must return non-empty bytecode (EVM). For Solana, the Solscan token page must load.
3. **Cross-checks (EVM).** `router.factory()` equals the listed factory. `router.WETH()` is the chain's wrapped native token. Tokens are checked with `name()`, `symbol()` and `totalSupply()`, factories with `allPairsLength()`.
4. **Source verification.**
   - The chain's explorer page was read: Basescan, Polygonscan, Etherscan, and Snowtrace through the Routescan API.
   - BscScan and Arbiscan returned a Cloudflare challenge to the automated check, so their pages could not be read.
   - [Sourcify](https://sourcify.dev) was queried for every EVM address, using its v2 contract API.

## Source-verification status

| Chain | Contract | Address | Explorer | Sourcify | Contract name | Compiler | Status |
|---|---|---|---|---|---|---|---|
| BNB Smart Chain | MARCO token (canonical) | [`0x9635…210b`](https://bscscan.com/address/0x963556de0eb8138E97A85F0A86eE0acD159D210b) | BscScan: page not readable by automated check (Cloudflare challenge) | match | StandardToken | v0.8.7 | 🟦 sourcify-verified |
| BNB Smart Chain | MelegaSwap V2 Router | [`0xc250…EAB3`](https://bscscan.com/address/0xc25033218D181b27D4a2944Fbb04FC055da4EAB3) | BscScan: page not readable by automated check (Cloudflare challenge) | exact match | DEXRouter | v0.6.6 | 🟦 sourcify-verified |
| BNB Smart Chain | MelegaSwap V2 Factory | [`0xb7E5…039C`](https://bscscan.com/address/0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C) | BscScan: page not readable by automated check (Cloudflare challenge) | exact match | DEXFactory | v0.5.16 | 🟦 sourcify-verified |
| BNB Smart Chain | Create Token Factory v1 | [`0x6DbB…d311`](https://bscscan.com/address/0x6DbB5d7162842dA94ef9172AedC8D148d203d311) | BscScan: page not readable by automated check (Cloudflare challenge) | not found | – | – | 🔎 on-chain confirmed |
| BNB Smart Chain | Liquidity Building Factory | [`0xB9f3…4e82`](https://bscscan.com/address/0xB9f3e3020141157C215902acC1fDF65e49bE4e82) | BscScan: page not readable by automated check (Cloudflare challenge) | not found | – | – | 🔎 on-chain confirmed |
| BNB Smart Chain | MARCO LayerZero adapter (**legacy, test deployment**) | [`0xC92B…399E`](https://bscscan.com/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) | BscScan: page not readable by automated check (Cloudflare challenge) | not found | – | – | 🔎 on-chain confirmed |
| Base | MelegaSwap V2 Router | [`0x1B30…94e5`](https://basescan.org/address/0x1B30D21354a082EeBC66c4C5E56320759f7994e5) | Basescan: Source Code Verified (Exact Match) | match | DEXRouter | v0.6.6 | ✅ explorer-verified |
| Base | MelegaSwap V2 Factory | [`0x78fA…E530`](https://basescan.org/address/0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530) | Basescan: Source Code Verified (Exact Match) | match | DEXFactory | v0.5.16 | ✅ explorer-verified |
| Base | MARCO token, MelegaSwap token list (**legacy, test deployment**) | [`0x56e4…d8d7`](https://basescan.org/address/0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7) | Basescan: Exact Match | exact match | DefiV3Token | v0.8.17 | ✅ explorer-verified |
| Base | MARCO OFT, LayerZero (**legacy, test deployment**) | [`0xC92B…399E`](https://basescan.org/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) | Basescan: not verified (only a cross-chain Similar Match suggestion) | not found | – | – | 🔎 on-chain confirmed |
| Polygon | MelegaSwap V2 Router | [`0x6493…2EFe`](https://polygonscan.com/address/0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe) | Polygonscan: Source Code Verified (Exact Match) | exact match | DEXRouter | v0.6.6 | ✅ explorer-verified |
| Polygon | MelegaSwap V2 Factory | [`0x2541…fC80`](https://polygonscan.com/address/0x2541DBEa199a22501D75EA141627776Bd4EefC80) | Polygonscan: Source Code Verified (Exact Match) | exact match | DEXFactory | v0.5.16 | ✅ explorer-verified |
| Polygon | MARCO token (**legacy, test deployment**) | [`0xD3e2…8AC2`](https://polygonscan.com/address/0xD3e28c74177B812d1543A406aD1A97ee3C398AC2) | Polygonscan: Source Code Verified (Exact Match) | not found | SimpleToken | – | ✅ explorer-verified |
| Ethereum | MelegaSwap V2 Router | [`0xFF8E…631C`](https://etherscan.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) | Etherscan: Source Code Verified (Exact Match) | exact match | DEXRouter | v0.6.6 | ✅ explorer-verified |
| Ethereum | MelegaSwap V2 Factory | [`0x149E…3680`](https://etherscan.io/address/0x149EE9245E5eD52a89Ea777d19AD3A5D87873680) | Etherscan: Source Code Verified (Exact Match) | exact match | DEXFactory | v0.5.16 | ✅ explorer-verified |
| Arbitrum One | MelegaSwap V2 Router | [`0x149e…3680`](https://arbiscan.io/address/0x149ee9245e5ed52a89ea777d19ad3a5d87873680) | Arbiscan: page not readable by automated check (Cloudflare challenge) | exact match | PancakeRouter | v0.6.6 | 🟦 sourcify-verified |
| Arbitrum One | MelegaSwap V2 Factory | [`0x816d…8ede`](https://arbiscan.io/address/0x816ddf4e751dfe6a5e65837f721c5fd971108ede) | Arbiscan: page not readable by automated check (Cloudflare challenge) | exact match | DEXFactory | v0.5.16 | 🟦 sourcify-verified |
| Avalanche C-Chain | MelegaSwap V2 Router | [`0x5A38…6c7F`](https://snowtrace.io/address/0x5A38b0B75C2E199fD8098710594115A35ABb6c7F) | Snowtrace (Routescan API): not verified | not found | – | – | 🔎 on-chain confirmed |
| Avalanche C-Chain | MelegaSwap V2 Factory | [`0xFF8E…631C`](https://snowtrace.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) | Snowtrace (Routescan API): verified, DEXFactory | not found | DEXFactory | – | ✅ explorer-verified |
| Solana | MARCO mint, LayerZero OFT (**legacy, test deployment**) | [`AtiJdv…nm2V`](https://solscan.io/token/AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V) | Solscan: SPL token mint (no contract source to verify) | n/a | – | – | 🔎 on-chain confirmed |
| Solana | MARCO mint, MELEGA (canonical) | [`6SWgjm…W1VF`](https://solscan.io/token/6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF) | Solscan: SPL token mint (no contract source to verify) | n/a | – | – | 🔎 on-chain confirmed |

## MARCO deployments: canonical vs legacy

Canonical MARCO contracts are those listed on marco.melega.ai, CoinMarketCap and CoinGecko (read on 13 December 2026: the CoinGecko API `/coins/melega` platforms field, the CoinMarketCap detail API contract list, and the marco.melega.ai token page). Everything else is a **legacy (test deployment)**.

On-chain checks performed with public RPCs (`name()`, `symbol()`, `totalSupply()`):

| Network | Address | name / symbol | totalSupply | Deployment |
|---|---|---|---|---|
| BNB Smart Chain | `0x9635…210b` | MELEGA / MARCO | 1,000,000,000 | canonical |
| Polygon | `0xF31A…4615` | MELEGA / MARCO | 22,660,129.237334 | canonical |
| Robinhood Chain | `0x8039…4bFB` | MELEGA / MARCO | 22,480,949.178702 | canonical |
| Base | `0xa2c8…79C7` | MELEGA / MARCO | 0 at check time | official, pending a correct listing |
| Arc | `0x30Eb…A265` | not read (public RPC unavailable) | n/a | canonical (listed by all three sources) |
| Base | `0x56e4…d8d7` | MELEGA / MARCO | 10,000,000 | legacy |
| Polygon | `0xD3e2…8AC2` | MELEGA / MARCO | 10,000,000 | legacy |

Source verification of the new canonical entries (Polygon, Robinhood Chain, Base, Arc) has not been checked yet.

## Notes

- **Unreadable is not unverified.** "BscScan / Arbiscan: not readable" means the automated check could not load the page. It does not mean the source is unverified. Open the explorer link to see the current state.
- **MARCO OFT on Base** (`0xC92B…399E`) has no verified source on Basescan. Basescan only *suggests* a cross-chain "Similar Match".
- **MelegaSwap V2 Router on Avalanche** has no verified source on Snowtrace. The factory on Avalanche is verified.
- **Solana MARCO mints** are SPL token mints owned by the standard SPL Token program, so there is no project contract source to verify. The LayerZero OFT program behind the OFT mint (`Gti4f873FUw5jpMa4wnRVcZDjr5YwonZ1FcY8vXu2Wnm`) is **not** listed as a verified build on OtterSec's verify registry.
- **Changing values.** Balances, supplies and pair counts change over time. Values quoted elsewhere in this repository are as of the check date.

## To do

Publish verified sources for the entries without them:
- Create Token Factory v1 (BNB Smart Chain)
- Liquidity Building Factory (BNB Smart Chain)
- MARCO LayerZero adapter (BNB Smart Chain)
- MARCO OFT (Base)
- MelegaSwap V2 Router (Avalanche)

Then re-check BscScan and Arbiscan in a browser.
