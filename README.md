# Melega Contracts

On-chain contract addresses of the Melega ecosystem, per chain, with an explorer link and an explicit **verification status** for every entry.

- Last checked: **13 December 2026**
- Entries: **21** (3 explorer-verified, 18 on-chain confirmed)
- Machine-readable data: [`addresses.json`](addresses.json) · TypeScript package: [melega-sdk](https://github.com/melega-labs/melega-sdk)
- Methodology and limits: [VERIFICATION.md](VERIFICATION.md)

> Always verify an address yourself on the block explorer before interacting. This list is informational and not financial advice. Open an issue if you see a mistake.

## Verification statuses

| Status | Meaning |
|---|---|
| ✅ **explorer-verified** | The contract exists on-chain **and** its source code is shown as verified on the chain's block explorer (confirmed when this list was last checked). |
| 🔎 **on-chain confirmed** | The contract exists on-chain (bytecode read through a public RPC) and the listed cross-checks passed (for example `router.factory()`, `name()`, `symbol()`, `totalSupply()`). Source verification on the explorer was **not** confirmed. |

## BNB Smart Chain (chain id 56)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MARCO token | `0x963556de0eb8138E97A85F0A86eE0acD159D210b` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); name()=MELEGA, symbol()=MARCO, totalSupply()=1,000,000,000 | [view](https://bscscan.com/address/0x963556de0eb8138E97A85F0A86eE0acD159D210b) |
| MelegaSwap V2 Router | `0xc25033218D181b27D4a2944Fbb04FC055da4EAB3` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); factory() returns the factory below; WETH() returns WBNB | [view](https://bscscan.com/address/0xc25033218D181b27D4a2944Fbb04FC055da4EAB3) |
| MelegaSwap V2 Factory | `0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); allPairsLength()=517 | [view](https://bscscan.com/address/0xb7E5848e1d0CB457f2026670fCb9BbdB7e9E039C) |
| Create Token Factory v1 | `0x6DbB5d7162842dA94ef9172AedC8D148d203d311` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC) | [view](https://bscscan.com/address/0x6DbB5d7162842dA94ef9172AedC8D148d203d311) |
| Liquidity Building Factory | `0xB9f3e3020141157C215902acC1fDF65e49bE4e82` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC) | [view](https://bscscan.com/address/0xB9f3e3020141157C215902acC1fDF65e49bE4e82) |
| MARCO LayerZero adapter | `0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC) | [view](https://bscscan.com/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) |

## Base (chain id 8453)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MelegaSwap V2 Router | `0x1B30D21354a082EeBC66c4C5E56320759f7994e5` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); factory() returns the factory below; WETH() returns WETH | [view](https://basescan.org/address/0x1B30D21354a082EeBC66c4C5E56320759f7994e5) |
| MelegaSwap V2 Factory | `0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); allPairsLength()=46 | [view](https://basescan.org/address/0x78fA7Fa39CF6544DD9768A75d8Ad8C45854aE530) |
| MARCO token (MelegaSwap token list) | `0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); name()=MELEGA, symbol()=MARCO, totalSupply()=10,000,000 | [view](https://basescan.org/address/0x56e46bE7714550A4Cb7bD0863BaB2680c099d8d7) |
| MARCO OFT (LayerZero) | `0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); symbol()=MARCO; totalSupply()=0 at check time Same address as the BNB Smart Chain adapter. | [view](https://basescan.org/address/0xC92B49ddF9312cbfc01Ad397963dF915C7a2399E) |

## Polygon (chain id 137)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MelegaSwap V2 Router | `0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe` | ✅ explorer-verified | Explorer: "Source Code Verified, Exact Match", contract DEXRouter; factory() returns the factory below | [view](https://polygonscan.com/address/0x64935e2A3d8F3840445fB2DdF37FBBfc3b292EFe) |
| MelegaSwap V2 Factory | `0x2541DBEa199a22501D75EA141627776Bd4EefC80` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); allPairsLength()=50 | [view](https://polygonscan.com/address/0x2541DBEa199a22501D75EA141627776Bd4EefC80) |
| MARCO token | `0xD3e28c74177B812d1543A406aD1A97ee3C398AC2` | ✅ explorer-verified | Explorer: "Source Code Verified, Exact Match", contract SimpleToken; name()=MELEGA, symbol()=MARCO, totalSupply()=10,000,000 | [view](https://polygonscan.com/address/0xD3e28c74177B812d1543A406aD1A97ee3C398AC2) |

## Ethereum (chain id 1)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MelegaSwap V2 Router | `0xFF8EBf8edf1C533A02d066f852788773BdCD631C` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); factory() returns the factory below | [view](https://etherscan.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) |
| MelegaSwap V2 Factory | `0x149EE9245E5eD52a89Ea777d19AD3A5D87873680` | ✅ explorer-verified | Explorer: "Source Code Verified, Exact Match", contract DEXFactory; allPairsLength()=6 | [view](https://etherscan.io/address/0x149EE9245E5eD52a89Ea777d19AD3A5D87873680) |

## Arbitrum One (chain id 42161)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MelegaSwap V2 Router | `0x149ee9245e5ed52a89ea777d19ad3a5d87873680` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); factory() returns the factory below | [view](https://arbiscan.io/address/0x149ee9245e5ed52a89ea777d19ad3a5d87873680) |
| MelegaSwap V2 Factory | `0x816ddf4e751dfe6a5e65837f721c5fd971108ede` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); allPairsLength()=0 at check time | [view](https://arbiscan.io/address/0x816ddf4e751dfe6a5e65837f721c5fd971108ede) |

## Avalanche C-Chain (chain id 43114)

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MelegaSwap V2 Router | `0x5A38b0B75C2E199fD8098710594115A35ABb6c7F` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); factory() returns the factory below | [view](https://snowtrace.io/address/0x5A38b0B75C2E199fD8098710594115A35ABb6c7F) |
| MelegaSwap V2 Factory | `0xFF8EBf8edf1C533A02d066f852788773BdCD631C` | 🔎 on-chain confirmed | Bytecode present (eth_getCode via public RPC); allPairsLength()=0 at check time | [view](https://snowtrace.io/address/0xFF8EBf8edf1C533A02d066f852788773BdCD631C) |

## Solana

| Contract | Address | Status | Checks | Explorer |
|---|---|---|---|---|
| MARCO mint (LayerZero OFT) | `AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V` | 🔎 on-chain confirmed | Explorer token page loads: MARCO (MARCO), 9 decimals | [view](https://solscan.io/token/AtiJdvBNZQgo2y7H35822sH39Ygnsa9rKNa6jChonm2V) |
| MARCO mint (MELEGA) | `6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF` | 🔎 on-chain confirmed | Explorer token page loads: MELEGA (MARCO), 9 decimals | [view](https://solscan.io/token/6SWgjmuTyPAcYYU77Mzf1gE6QA7ZcZsbsfiThz2cW1VF) |

## Not listed (yet)

Products without a verified public mainnet deployment are intentionally not listed. If an address is missing here, it has not been confirmed. Nothing in this repository is guessed.

## License

[MIT](LICENSE)
