export const DEFAULT_POW_DIFFICULTY = 13;
const MAX_POW_ITERATIONS = 500_000;
const POW_BATCH_SIZE = 32;

const encoder = new TextEncoder();

export function hasLeadingZeroBits(bytes: Uint8Array, bits: number): boolean {
  if (bits <= 0) return true;
  const fullBytes = Math.floor(bits / 8);
  const remBits = bits % 8;
  if (fullBytes > bytes.length) return false;
  for (let i = 0; i < fullBytes; i += 1) {
    if (bytes[i] !== 0) return false;
  }
  if (remBits === 0) return true;
  const mask = 0xff << (8 - remBits);
  return (bytes[fullBytes] & mask) === 0;
}

export async function computePowHash(nonce: string, solution: string): Promise<Uint8Array> {
  const input = encoder.encode(`skoorite:pow:${nonce}:${solution}`);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", input);
  return new Uint8Array(digest);
}

export async function verifyPow(nonce: string, solution: string, difficulty: number): Promise<boolean> {
  if (!nonce || !solution || solution.length > 64) return false;
  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 24) return false;
  const hash = await computePowHash(nonce, solution);
  return hasLeadingZeroBits(hash, difficulty);
}

export async function solvePow(
  nonce: string,
  difficulty = DEFAULT_POW_DIFFICULTY,
  options?: { signal?: AbortSignal; maxIterations?: number },
): Promise<string> {
  const maxIterations = options?.maxIterations ?? MAX_POW_ITERATIONS;
  for (let base = 0; base < maxIterations; base += POW_BATCH_SIZE) {
    if (options?.signal?.aborted) {
      throw new Error("PoW aborted");
    }
    const candidates: string[] = [];
    for (let offset = 0; offset < POW_BATCH_SIZE && base + offset < maxIterations; offset += 1) {
      candidates.push((base + offset).toString(36));
    }
    const hashes = await Promise.all(candidates.map((candidate) => computePowHash(nonce, candidate)));
    for (let i = 0; i < hashes.length; i += 1) {
      if (hasLeadingZeroBits(hashes[i], difficulty)) {
        return candidates[i];
      }
    }
  }
  throw new Error("PoW failed to converge within iteration limit");
}
