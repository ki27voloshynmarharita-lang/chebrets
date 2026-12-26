import type { Order, OrderInput, OrderQuery, OrderStatus, Page } from "@chebrets/contracts";

import { api } from "../../lib";

interface StatusChange {
  id: string;
  status: OrderStatus;
}

const orderApi = api.injectEndpoints({
  endpoints: (build) => ({
    ownOrders: build.query<Page<Order>, number>({
      query: (page) => ({ path: "/orders", query: { page } }),
    }),
    allOrders: build.query<Page<Order>, OrderQuery>({
      query: ({ page, status }) => ({ path: "/staff/orders", query: { page, status } }),
    }),
    order: build.query<Order, string>({
      query: (id) => ({ path: `/orders/${id}` }),
    }),
    placeOrder: build.mutation<Order, OrderInput>({
      query: (body) => ({ path: "/orders", method: "POST", body }),
    }),
    moveOrder: build.mutation<Order, StatusChange>({
      query: ({ id, status }) => ({ path: `/orders/${id}/status`, method: "PATCH", body: { status } }),
    }),
  }),
});

const { endpoints } = orderApi;
const FRESH = { subscribe: false, forceRefetch: true };
const UNTRACKED = { track: false };

export const listOwnOrders = (page: number) => endpoints.ownOrders.initiate(page, FRESH);
export const listAllOrders = (query: OrderQuery) => endpoints.allOrders.initiate(query, FRESH);
export const findOrder = (id: string) => endpoints.order.initiate(id, FRESH);
export const placeOrder = (input: OrderInput) => endpoints.placeOrder.initiate(input, UNTRACKED);
export const moveOrder = (change: StatusChange) => endpoints.moveOrder.initiate(change, UNTRACKED);
