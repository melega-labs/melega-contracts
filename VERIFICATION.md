# Verification methodology

Checked on **13 December 2026** (Europe/Rome).

For every entry:

1. **Origin.** The address comes from Melega's own deployment records and chain configuration.
2. **Existence.** `eth_getCode` against a public RPC endpoint must return non-empty bytecode (EVM). For Solana, the Solscan token page must load for the mint.
3. **Cross-checks (EVM).** Where applicable: `router.factory()` equals the listed factory; `router.WETH()` returns the chain's wrapped native token; `name()`, `symbol()` and `totalSupply()` of tokens; `allPairsLength()` of factories.
4. **Source verification.** The chain's block explorer page was loaded; the entry is **explorer-verified** only if the page showed verified source code.

Limits:

- BscScan could not be loaded by the automated fetch used for this list. BNB Smart Chain entries are therefore *on-chain confirmed* through RPC only. This does not mean the sources are unverified.
- A page that could not be read in full is not treated as verification. Absence of "explorer-verified" means "not confirmed", not "unverified".
- Balances, supplies and pair counts change over time; values quoted are as of the check date.
- Some deployments (for example Arbitrum and Avalanche factories) had no pairs at the check time.
- This list will be refreshed when addresses change. Send corrections as issues with an explorer link.
