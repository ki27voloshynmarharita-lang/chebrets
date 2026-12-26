import type { Credentials, Registration, Session } from "@chebrets/contracts";

import { api } from "../../lib";

const accountApi = api.injectEndpoints({
  endpoints: (build) => ({
    signIn: build.mutation<Session, Credentials>({
      query: (body) => ({ path: "/account/sign-in", method: "POST", body }),
    }),
    register: build.mutation<Session, Registration>({
      query: (body) => ({ path: "/account/register", method: "POST", body }),
    }),
  }),
});

export const signIn = (credentials: Credentials) => accountApi.endpoints.signIn.initiate(credentials, { track: false });

export const register = (registration: Registration) => accountApi.endpoints.register.initiate(registration, { track: false });
