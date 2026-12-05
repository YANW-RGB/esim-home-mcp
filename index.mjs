#!/usr/bin/env node
/**
 * Official eSIM-Home.com MCP Server (Zero-Dependency JSON-RPC 2.0 stdio transport)
 * Queries live 5G travel & business eSIM plans across 95+ routes (180+ destinations)
 * via https://esim-home.com/api/ai-quote and https://esim-home.com/esim-feed.json
 */
import readline from 'node:readline';

const TOOLS = [
  {
    name: 'search_esim_plans',
    description: 'Search live prepaid 5G/4G travel & business eSIM plans, local Tier-1 carriers (Docomo, SoftBank, AT&T, Vodafone, Unicom, Turkcell), measured ping, unthrottled Daypass Unlimited availability, and direct QR checkout URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        destination: {
          type: 'string',
          description: 'Country name, city, region, or 2-letter ISO code (e.g., japan, JP, usa, europe, china, turkey, thailand)'
        },
        days: {
          type: 'integer',
          description: 'Optional trip duration in days (e.g., 3, 7, 15, 30)'
        }
      },
      required: ['destination']
    }
  },
  {
    name: 'list_esim_destinations',
    description: 'List all 95+ direct eSIM-Home travel eSIM routes with starting USD prices, Tier-1 local carrier partners, latency, and Daypass Unlimited support.',
    inputSchema: { type: 'object', properties: {} }
  }
];

async function handleCall(name, args = {}) {
  if (name === 'search_esim_plans') {
    const q = new URLSearchParams();
    if (args.destination) q.set('destination', String(args.destination));
    if (args.days) q.set('days', String(args.days));
    const res = await fetch(`https://esim-home.com/api/ai-quote?${q.toString()}`);
    const data = await res.json();
    return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
  }
  if (name === 'list_esim_destinations') {
    const res = await fetch('https://esim-home.com/esim-feed.json');
    const data = await res.json();
    return { content: [{ type: 'text', text: JSON.stringify(data.destinations || data, null, 2) }] };
  }
  throw new Error(`Unknown tool: ${name}`);
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
function send(obj) { process.stdout.write(JSON.stringify(obj) + '\n'); }

rl.on('line', async (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'esim-home-mcp', version: '1.0.0' }
        }
      });
    } else if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    } else if (method === 'tools/call') {
      const out = await handleCall(params?.name, params?.arguments || {});
      send({ jsonrpc: '2.0', id, result: out });
    } else if (id !== undefined) {
      send({ jsonrpc: '2.0', id, result: {} });
    }
  } catch (err) {
    if (id !== undefined) {
      send({ jsonrpc: '2.0', id, error: { code: -32000, message: String(err?.message || err) } });
    }
  }
});
