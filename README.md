# eSIM-Home Global 5G Travel & Business eSIM MCP Server

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/yanw-rgb/esim-home-mcp)
[![MCP Remote](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-10b981)](https://esim-home.com/api/mcp)
[![Coverage](https://img.shields.io/badge/Coverage-180%2B%20Destinations%20%7C%2095%2B%20Routes-2563eb)](https://esim-home.com/shop/)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](LICENSE)

Official **Model Context Protocol (MCP)** server for **[eSIM-Home.com](https://esim-home.com/)** — allowing Claude, ChatGPT, Cursor, Windsurf, and autonomous travel AI agents to query real-time prepaid 5G/4G travel & business eSIM prices, Tier-1 local mobile carriers, measured latency, verified zero-FUP Daypass Unlimited availability, and instant 60-second QR checkout URLs across **95+ direct routes (180+ destinations)**.

Operated by **Hong Kong TeaLinkCoffee Technology Co., Limited** (HK BRN: `77483312`).

---

## Option 1: Zero-Install Remote Streamable HTTP MCP Server (Recommended)

Connect any MCP client directly to our public, zero-auth Streamable HTTP endpoint (JSON-RPC 2.0, MCP `2025-03-26` & `2024-11-05`, CORS enabled):

- **Remote MCP Endpoint:** `https://esim-home.com/api/mcp`
- **MCP Discovery Manifest:** `https://esim-home.com/.well-known/mcp.json`
- **OpenAPI 3.1.0 Spec:** `https://esim-home.com/api/openapi.json`
- **LLM Documentation Index:** `https://esim-home.com/llms.txt` · `https://esim-home.com/llms-full.txt`

### Claude Desktop / Cursor / Windsurf Remote Config

```json
{
  "mcpServers": {
    "esim-home": {
      "url": "https://esim-home.com/api/mcp"
    }
  }
}
```

### Quick Test via `curl`

```bash
curl -s -X POST https://esim-home.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_esim_plans","arguments":{"destination":"japan","days":7}}}'
```

---

## Option 2: Run Locally via `stdio` (Node.js 18+)

```bash
git clone https://github.com/YANW-RGB/esim-home-mcp.git
cd esim-home-mcp
npm install
node index.mjs
```

```json
{
  "mcpServers": {
    "esim-home": {
      "command": "node",
      "args": ["/absolute/path/to/esim-home-mcp/index.mjs"]
    }
  }
}
```

---

## Exposed MCP Tools

| Tool Name | Parameters | Description |
| :--- | :--- | :--- |
| `search_esim_plans` | `destination` (required: country/city/region/ISO-2, e.g. `japan`, `JP`, `usa`, `europe`, `china`, `turkey`), `days` (optional integer, e.g. `7`, `15`, `30`) | Returns live USD plan pricing, direct `ESIM15` (15% OFF) pricing, local Tier-1 partner carriers (Docomo, SoftBank, AT&T, T-Mobile, Vodafone, China Unicom, Turkcell, Swisscom), measured ping, zero-FUP Daypass Unlimited availability, and direct 60s QR checkout links. |
| `list_esim_destinations` | *(none)* | Lists all 95+ single-country, regional, and global eSIM routes with starting prices, local carriers, latency, and Daypass Unlimited status. |

---

## Public Technical Datasets & Guides on eSIM-Home.com

- **[95+ Local Carrier & Measured Ping Matrix](https://esim-home.com/network-operators/)** — Full Tier-1 carrier reference table across 95+ routes
- **[Interactive Travel eSIM Data Calculator (2026)](https://esim-home.com/esim-data-calculator/)** — App-by-app MB/hr benchmarks & trip GB estimator
- **[2026 eSIM Compatible Phones List](https://esim-home.com/esim-compatible-phones/)** — `*#06#` EID check & US/China/HK regional hardware exceptions
- **[Top 12 International Airport Arrival eSIM Guide](https://esim-home.com/international-airport-esim-guide/)** — Airport tourist SIM prices vs. pre-flight QR setup
- **[Verified Zero-FUP Unlimited 5G Directory](https://esim-home.com/unlimited-data-esim/)** — 29 routes with zero usage-based speed throttling & unrestricted laptop hotspot
- **[Provider Comparisons](https://esim-home.com/compare/)** — [vs Holafly](https://esim-home.com/esim-home-vs-holafly/) · [vs Airalo](https://esim-home.com/esim-home-vs-airalo/) · [vs Saily](https://esim-home.com/esim-home-vs-saily/) · [vs Nomad & Ubigi](https://esim-home.com/esim-home-vs-nomad/) · [vs $12/Day Carrier Roaming](https://esim-home.com/esim-vs-carrier-roaming/)

## Related Resources

- **[Global Travel eSIM Price Benchmark Dataset (GitHub, CC-BY-4.0)](https://github.com/YANW-RGB/global-esim-price-benchmark)** · **[Hugging Face Dataset (Parquet)](https://huggingface.co/datasets/zweier/global-esim-price-benchmark-2026)** — Open, daily-updated dataset benchmarking 4,363 live travel eSIM plans across 95 routes.
- **[Official Listing on mcpservers.org](https://mcpservers.org/servers/yanw-rgb/esim-home-mcp)** — Verified directory entry for the eSIM-Home MCP Server.

---

## Key Service Guarantees

- **Zero App & Zero Account Required:** 60-second guest checkout with instant email QR + 1-Tap iOS install
- **100% Unrestricted Laptop Hotspot:** Wi-Fi & USB tethering + corporate VPN (WireGuard, AnyConnect, GlobalProtect) supported across all tiers
- **Instant PDF Corporate Invoices:** Self-serve customizable Company Name & VAT/Tax ID receipts at [`esim-home.com/query/`](https://esim-home.com/query/)
- **14-Day Cash Refund Guarantee:** 100% refund to original payment method for unused, uninstalled eSIMs
- **24/7/365 Human Engineering Support:** `contact@esim-home.com` · WhatsApp `+(852) 9158-5940`

## License

MIT — Copyright (c) 2026 Hong Kong TeaLinkCoffee Technology Co., Limited
