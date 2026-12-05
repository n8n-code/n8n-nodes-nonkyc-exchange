# @n8n-dev/n8n-nodes-nonkyc-exchange

![nonkyc-exchange Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-nonkyc-exchange.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-nonkyc-exchange)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing nonkyc-exchange API integrations by hand.**

Every time you connect n8n to nonkyc-exchange, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to nonkyc-exchange took 5 minutes, not half a day?**

This node gives you **7+ resources** out of the box: **Assets**, **Markets**, **Pools**, **Account Private**, **Supplementary Endpoints**, and 2 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-nonkyc-exchange
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-nonkyc-exchange`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **nonkyc-exchange API** → paste your API key
3. Drag the **nonkyc-exchange** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Assets</b> (2 operations)</summary>

- Get List Assets
- Get Asset Info

</details>

<details>
<summary><b>Markets</b> (5 operations)</summary>

- Get List Markets
- Get Market Info
- Get Market Order Book
- Get Market Candles
- Get List Market Trades

</details>

<details>
<summary><b>Pools</b> (3 operations)</summary>

- Get List Pools
- Get Pool Info
- Get List Pool Trades

</details>

<details>
<summary><b>Account Private</b> (13 operations)</summary>

- Get Balances
- Get Deposit Address
- Post Create Order
- Post Cancel Order
- Post Cancel All Orders
- Post Create Withdrawal
- Get List Deposits
- Get List Withdrawals
- Get Order
- Get List Orders
- Get List Trades
- Get Trading Fees
- Get Order With Trades

</details>

<details>
<summary><b>Supplementary Endpoints</b> (14 operations)</summary>

- Get exchange info
- Get Server Time
- Get Market summary feed
- Get Asset feed
- Get Ticker feed
- Get Order book feed
- Get Recent trades feed
- Get List markets
- Get List trades since
- Get Order book snapshot
- Get List pairs
- Get ticker
- Get List tickers
- Get order book

</details>

<details>
<summary><b>Public</b> (1 operations)</summary>

- Get List Withdrawal Fees

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from nonkyc-exchange docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official nonkyc-exchange OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **nonkyc-exchange** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the nonkyc-exchange API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
