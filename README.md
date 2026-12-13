# Melega Contracts

On-chain contract addresses of the Melega ecosystem, per chain, with an explorer link and an explicit **verification status** for every entry.

- Last checked: **13 December 2026**
- Entries: **25** (see statuses below). MARCO deployments are marked **canonical** or **legacy (test deployment)**
- Machine-readable data: [`addresses.json`](addresses.json) · TypeScript package: [melega-sdk](https://github.com/melega-labs/melega-sdk)
- Source-verification details: [VERIFICATION.md](VERIFICATION.md) · Security audits: [AUDITS.md](AUDITS.md)
- Integrations: [DefiLlama TVL adapter](integrations/defillama/)

> Always verify an address yourself on the block explorer before interacting. This list is informational and not financial advice. Open an issue if you see a mistake.

## MARCO token: canonical and legacy deployments

The definitive MARCO token contracts are the ones listed on **[marco.melega.ai](https://marco.melega.ai/token)**, **[CoinMarketCap](https://coinmarketcap.com/currencies/melega/)** and **[CoinGecko](https://www.coingecko.com/en/coins/melega)**. Every other MARCO contract in this repository is a **legacy (test deployment)** and must not be used as MARCO.

| Network | Canonical MARCO | marco.melega.ai | CoinMarketCap | CoinGecko |
|---|---|---|---|---|
| BNB Smart Chain | [`0x963556de0eb8138E97A85F0A86eE0acD159D210b`](https://bscscan.com/token/0x963556de0eb8138E97A85F0A86eE0acD159D210b) | yes | yes | yes |
| Solana | [`6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF`](https://solscan.io/token/6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF) | yes | yes | yes |
| Polygon | [`0xF31A621A0e75d90fdA320EeE52956D718Fa34615`](https://polygonscan.com/token/0xF31A621A0e75d90fdA320EeE52956D718Fa34615) | yes | yes | yes |
| Robinhood Chain | [`0x803925DacEcCc32343cdac0C731dB07a1A384bFB`](https://robinhoodchain.blockscout.com/token/0x803925DacEcCc32343cdac0C731dB07a1A384bFB) | yes | yes | yes |
| Arc | [`0x30Eb6f2878f60Ba0eD6418BFE7CAdCd0F475A265`](https://arc-scan.org/token/0x30Eb6f2878f60Ba0eD6418BFE7CAdCd0F475A265) | yes | yes | yes |
| Base | [`0xa2c8b941542AE0599774D1661CB7B773BC0e79C7`](https://basescan.org/token/0xa2c8b941542AE0599774D1661CB7B773BC0e79C7) | yes | **not listed** | **not listed** |

> **Base:** `0xa2c8…79C7` is the **official** MARCO contract on Base, as confirmed by the Founder. It is listed on marco.melega.ai and is **pending a correct listing** on CoinMarketCap and CoinGecko, which do not list a Base contract for MARCO yet. It is not a legacy contract.

**Legacy (test deployments), do not use as MARCO:** Base `0x56e4…d8d7`, Polygon `0xD3e2…8AC2`, the Solana OFT mint `AtiJdv…nm2V`, the LayerZero OFT on Base and the LayerZero adapter on BNB Smart Chain (`0xC92B…399E`). They are kept below for transparency only. Checked on 13 December 2026.

## Verification statuses

| Status | Meaning |
|---|---|
| ✅ **explorer-verified** | Bytecode exists on-chain **and** the chain's block explorer shows verified source code. |
| 🟦 **sourcify-verified** | Bytecode exists on-chain and [Sourcify](https://sourcify.dev) holds a verified source match. The block explorer page could not be read by the automated check. |
| 🔎 **on-chain confirmed** | Bytecode exists on-chain and the cross-checks passed (for example `router.factory()`, `name()`, `symbol()`). No verified source was confirmed. |

## BNB Smart Chain (chain id 56)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MARCO token (**canonical**) | `0x963556de0eb8138E97A85F0A86eE0acD159D210b` | 🟦 sourcify-verified | [view](https://bscscan.com/address/0x963556de0eb8138E97A85F0A86eE0acD159D210b) |
| MelegaSwap V2 Router | `0xc25033218D181b27D4a2944Fbb04FC055da4EAB3` | 🟦 sourcify-verified | [view](https://bscscan.com/address/0xc25033218D181b27D4a2944Fbb04FC055da4EAB3) |
| MelegaSwap V2 Factory | `0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C` | 🟦 sourcify-verified | [view](https://bscscan.com/address/0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C) |
| Create Token Factory v1 | `0x6DbB5d7162842dA94ef9172AedC8D148d203d311` | 🔎 on-chain confirmed | [view](https://bscscan.com/address/0x6DbB5d7162842dA94ef9172AedC8D148d203d311) |
| Liquidity Building Factory | `0xB9f3e3020141157C215902acC1fDF65e49bE4e82` | 🔎 on-chain confirmed | [view](https://bscscan.com/address/0xB9f3e3020141157C215902acC1fDF65e49bE4e82) |
| MARCO LayerZero adapter (**legacy, test deployment**) | `0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E` | 🔎 on-chain confirmed | [view](https://bscscan.com/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) |

## Base (chain id 8453)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MelegaSwap V2 Router | `0x1B30D21354a082EeBC66c4C5E56320759f7994e5` | ✅ explorer-verified | [view](https://basescan.org/address/0x1B30D21354a082EeBC66c4C5E56320759f7994e5) |
| MelegaSwap V2 Factory | `0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530` | ✅ explorer-verified | [view](https://basescan.org/address/0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530) |
| MARCO token (**legacy, test deployment**) | `0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7` | ✅ explorer-verified | [view](https://basescan.org/address/0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7) |
| MARCO OFT, LayerZero (**legacy, test deployment**) | `0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E` | 🔎 on-chain confirmed | [view](https://basescan.org/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) |
| MARCO token (**official, pending a correct listing**) | `0xa2c8b941542AE0599774D1661CB7B773BC0e79C7` | 🔎 on-chain confirmed | [view](https://basescan.org/token/0xa2c8b941542AE0599774D1661CB7B773BC0e79C7) |

## Polygon (chain id 137)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MelegaSwap V2 Router | `0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe` | ✅ explorer-verified | [view](https://polygonscan.com/address/0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe) |
| MelegaSwap V2 Factory | `0x2541DBEa199a22501D75EA141627776Bd4EefC80` | ✅ explorer-verified | [view](https://polygonscan.com/address/0x2541DBEa199a22501D75EA141627776Bd4EefC80) |
| MARCO token (**legacy, test deployment**) | `0xD3e28c74177B812d1543A406aD1A97ee3C398AC2` | ✅ explorer-verified | [view](https://polygonscan.com/address/0xD3e28c74177B812d1543A406aD1A97ee3C398AC2) |
| MARCO token (**canonical**) | `0xF31A621A0e75d90fdA320EeE52956D718Fa34615` | 🔎 on-chain confirmed | [view](https://polygonscan.com/token/0xF31A621A0e75d90fdA320EeE52956D718Fa34615) |

## Ethereum (chain id 1)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MelegaSwap V2 Router | `0xFF8EBf8edf1C533A02d066f852788773BdCD631C` | ✅ explorer-verified | [view](https://etherscan.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) |
| MelegaSwap V2 Factory | `0x149EE9245E5eD52a89Ea777d19AD3A5D87873680` | ✅ explorer-verified | [view](https://etherscan.io/address/0x149EE9245E5eD52a89Ea777d19AD3A5D87873680) |

## Arbitrum One (chain id 42161)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MelegaSwap V2 Router | `0x149ee9245e5ed52a89ea777d19ad3a5d87873680` | 🟦 sourcify-verified | [view](https://arbiscan.io/address/0x149ee9245e5ed52a89ea777d19ad3a5d87873680) |
| MelegaSwap V2 Factory | `0x816ddf4e751dfe6a5e65837f721c5fd971108ede` | 🟦 sourcify-verified | [view](https://arbiscan.io/address/0x816ddf4e751dfe6a5e65837f721c5fd971108ede) |

## Avalanche C-Chain (chain id 43114)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MelegaSwap V2 Router | `0x5A38b0B75C2E199fD8098710594115A35ABb6c7F` | 🔎 on-chain confirmed | [view](https://snowtrace.io/address/0x5A38b0B75C2E199fD8098710594115A35ABb6c7F) |
| MelegaSwap V2 Factory | `0xFF8EBf8edf1C533A02d066f852788773BdCD631C` | ✅ explorer-verified | [view](https://snowtrace.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) |

## Robinhood Chain (chain id 4663)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MARCO token (**canonical**) | `0x803925DacEcCc32343cdac0C731dB07a1A384bFB` | 🔎 on-chain confirmed | [view](https://robinhoodchain.blockscout.com/token/0x803925DacEcCc32343cdac0C731dB07a1A384bFB) |

## Arc (chain id 5042)

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MARCO token (**canonical**) | `0x30Eb6f2878f60Ba0eD6418BFE7CAdCd0F475A265` | 📋 listed by sources (on-chain read not performed) | [view](https://arc-scan.org/token/0x30Eb6f2878f60Ba0eD6418BFE7CAdCd0F475A265) |

## Solana

| Contract | Address | Status | Explorer |
|---|---|---|---|
| MARCO mint, LayerZero OFT (**legacy, test deployment**) | `AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V` | 🔎 on-chain confirmed | [view](https://solscan.io/token/AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V) |
| MARCO mint, MELEGA (**canonical**) | `6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF` | 🔎 on-chain confirmed | [view](https://solscan.io/token/6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF) |

## Not listed (yet)

Products without a verified public mainnet deployment are intentionally not listed. If an address is missing here, it has not been confirmed. Nothing in this repository is guessed.

## License

[MIT](LICENSE)
