import type { Account, Credentials, Registration, Session, Viewer } from "@chebrets/contracts";

import { Failure } from "../../core/failure.js";
import { hashPassword, matchesPassword } from "../../core/password.js";

import type { AccountStore } from "./account.store.js";

interface AccountServiceOptions {
  accounts: AccountStore;
  issueToken: (viewer: Viewer) => string;
}

export function createAccountService({ accounts, issueToken }: AccountServiceOptions) {
  const openSession = (account: Account): Session => ({ token: issueToken(account), account });

  return {
    async register({ password, ...person }: Registration): Promise<Session> {
      const passwordHash = await hashPassword(password);

      return openSession(await accounts.create({ ...person, passwordHash, role: "guest" }));
    },

    async signIn({ email, password }: Credentials): Promise<Session> {
      const found = await accounts.findByEmail(email);
      const isPasswordCorrect = await matchesPassword(password, found?.passwordHash);

      if (!found || !isPasswordCorrect) {
        throw new Failure("UNAUTHORIZED", "Неправильна пошта або пароль");
      }

      return openSession(found.account);
    },
  };
}

export type AccountService = ReturnType<typeof createAccountService>;
