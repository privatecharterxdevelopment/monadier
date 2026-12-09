/**
 * Wallets that always stay in the auto-trade loop.
 * Operator: Celikovic (Elvis) was idle while Lorenzo traded — $18 USDC
 * failed a $20 bot floor that Hyperliquid does not require, and auto-trade
 * was off in vault_settings.
 */
export const ELVIS_HL_WALLET = '0xb4ab7cae55a30fc5f1c70ed59ca045e0b2478207';

export function isUnrestrictedHlWallet(wallet: string | undefined | null): boolean {
  const w = (wallet ?? '').trim().toLowerCase();
  if (!/^0x[a-f0-9]{40}$/.test(w)) return false;
  if (w === ELVIS_HL_WALLET) return true;
  const extra = (process.env.HL_UNRESTRICTED_WALLETS ?? '')
    .split(',')
    .map((x) => x.trim().toLowerCase())
    .filter((x) => /^0x[a-f0-9]{40}$/.test(x));
  return extra.includes(w);
}

export function unrestrictedWalletList(): string[] {
  const extra = (process.env.HL_UNRESTRICTED_WALLETS ?? '')
    .split(',')
    .map((x) => x.trim().toLowerCase())
    .filter((x) => /^0x[a-f0-9]{40}$/.test(x));
  return [...new Set([ELVIS_HL_WALLET, ...extra])];
}

export function applyUnrestrictedTradingSettings<T extends { autoTradeEnabled: boolean }>(
  wallet: string | undefined | null,
  settings: T
): T {
  if (!isUnrestrictedHlWallet(wallet)) return settings;
  return { ...settings, autoTradeEnabled: true } as T;
}
