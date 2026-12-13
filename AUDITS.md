# Security audits

This file lists only published, third-party audit reports that can be found publicly. Nothing here is implied or invented. If an audit is missing, it is not listed until a public report exists.

| Scope | Auditor | Date | Report | Findings summary (from the report) |
|---|---|---|---|---|
| MARCO (MELEGA) token, BNB Smart Chain, [`0x9635…210b`](https://bscscan.com/token/0x963556de0eb8138E97A85F0A86eE0acD159D210b) | StaySafu | 18 Aug 2022 | [PDF](https://cdn.prod.website-files.com/62028f8eb0fc0a29c5f31a98/6300e0d101baa431b496b504_StaySafu%20Audit%20-%20Melega.docx.pdf) | 0 critical, 0 major, 2 medium (initial supply minted to deployer, dependence on an external DEX protocol), 1 minor, 2 informational |

## Not audits

- **CertiK Skynet** has a [monitoring profile for MELEGA (MARCO)](https://skynet.certik.com/projects/melega). CertiK states that this profile "is not a security audit" and marks the project "Not Verified By CertiK".
- **MelegaSwap V2 router and factory** are Uniswap V2-style DEX contracts (`DEXRouter` / `DEXFactory`). No dedicated public audit report for the Melega deployments was found.
- **Other contracts** in [README.md](README.md) have no published audit report as of the check date: Create Token Factory, Liquidity Building, the MARCO LayerZero OFT and the Solana mints.

Last checked: 13 December 2026.
