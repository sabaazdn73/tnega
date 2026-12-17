// rpcTransport.js
//
// The one, real, shared BSC mainnet read transport, bloXroute as primary,
// a Infura BSC endpoint (bsc-mainnet.infura.io) as an automatic backup
// via viem's own `fallback()` transport, added 2026-09-04.
//
// Why it exists: a single-URL transport has nothing to fail over to when the
// primary is slow or unreachable (see wagmiConfig.js's 2026-08-29 note). This
// is the one place the transport lives, so every caller gets the same
// failover.
//
// `fallback()` is used in `{ rank: false }` mode deliberately: bloXroute
// is ALWAYS tried first, never reordered by measured latency/uptime, the
// same "in order, not ranked" requirement core/rpc.py's own backend
// version follows. Infura only gets a request when bloXroute's own
// attempt genuinely fails (a timeout, network error, or malformed/
// error RPC response) within its own real, short timeout, so a slow
// primary can't stall the app waiting to fail over.
import { http, fallback } from 'viem';

const PRIMARY_RPC = import.meta.env.VITE_MAINNET_READ_RPC || 'https://bsc.rpc.blxrbdn.com';
const INFURA_API_KEY = import.meta.env.VITE_INFURA_API_KEY;
const BACKUP_RPC = INFURA_API_KEY ? `https://bsc-mainnet.infura.io/v3/${INFURA_API_KEY}` : null;

// A few seconds, not a stall, short enough that a user waiting on a
// balance read or a tx receipt poll isn't stuck behind a dead primary for
// the default 10s viem would otherwise allow before this backup ever gets
// a chance to answer.
const PRIMARY_TIMEOUT_MS = 5_000;

export const MAINNET_READ_RPC = PRIMARY_RPC;
// Whether the Infura backup is configured in this build, for places that name
// who receives a request (wagmiConfig.js RPC_PROVIDER_NAMES).
export const HAS_BSC_BACKUP = !!BACKUP_RPC;

/** The real, shared BSC mainnet transport every read in this app should
 * use. Without a real `VITE_INFURA_API_KEY` configured, this is exactly
 * the same single-URL bloXroute transport both call sites already used,
 * a missing key never breaks anything, it just means no backup
 * exists yet. With one configured, bloXroute is still always tried
 * first; Infura only ever engages on a primary failure. */
export function getBscTransport() {
  const primary = http(PRIMARY_RPC, { timeout: PRIMARY_TIMEOUT_MS });
  if (!BACKUP_RPC) return primary;
  const backup = http(BACKUP_RPC);
  return fallback([primary, backup], { rank: false });
}
