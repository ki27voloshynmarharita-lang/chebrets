import { compare, hash } from "bcryptjs";

const COST = 12;
const ABSENT_ACCOUNT_HASH = "$2b$12$GhvMmNVjRW29ulnudl.LbuAnUtN/LRfe1JsBm1Xu6LE3059z5Tr8m";

export function hashPassword(password: string): Promise<string> {
  return hash(password, COST);
}

export function matchesPassword(password: string, passwordHash = ABSENT_ACCOUNT_HASH): Promise<boolean> {
  return compare(password, passwordHash);
}
