import type { Viewer } from "@chebrets/contracts";

import type { Api } from "../../core/server.js";

import { createAccountHandlers } from "./account.handler.js";
import { accountRoutes } from "./account.route.js";
import { createAccountService } from "./account.service.js";
import type { AccountStore } from "./account.store.js";

export { accountStore, type AccountStore } from "./account.store.js";

export function mountAccount(api: Api, accounts: AccountStore): void {
  const issueToken = ({ id, role }: Viewer) => api.jwt.sign({ sub: id, role });
  const service = createAccountService({ accounts, issueToken });

  accountRoutes(api, createAccountHandlers(service));
}
