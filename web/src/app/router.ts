import { createBrowserRouter, data, redirect, type RouteObject, RouterContextProvider } from "react-router";

import { storeContext } from "../lib";

import { AccountLayout } from "./AccountLayout";
import { requireSession, requireStaff, requireVisitor } from "./guards";
import { RootLayout } from "./RootLayout";
import { RouteFailure } from "./RouteFailure";
import { StaffLayout } from "./StaffLayout";
import { StartScreen } from "./StartScreen";
import { store } from "./store";

const publicRoutes: RouteObject[] = [
  { index: true, lazy: () => import("../routes/home") },
  { path: "menu", lazy: () => import("../routes/menu") },
  { path: "menu/:id", lazy: () => import("../routes/dish") },
  { path: "booking", lazy: () => import("../routes/booking") },
  { path: "cart", lazy: () => import("../routes/cart") },
  { path: "about", lazy: () => import("../routes/about") },
  { path: "sign-out", lazy: () => import("../routes/sign-out") },
];

const visitorRoutes: RouteObject = {
  middleware: [requireVisitor],
  children: [
    { path: "sign-in", lazy: () => import("../routes/sign-in") },
    { path: "register", lazy: () => import("../routes/register") },
  ],
};

const accountRoutes: RouteObject = {
  middleware: [requireSession],
  children: [
    { path: "checkout", lazy: () => import("../routes/checkout") },
    {
      path: "account",
      Component: AccountLayout,
      children: [
        { index: true, loader: () => redirect("/account/orders") },
        { path: "orders", lazy: () => import("../routes/my-orders") },
        { path: "orders/:id", lazy: () => import("../routes/my-order") },
        { path: "bookings", lazy: () => import("../routes/my-bookings") },
        { path: "bookings/:id", lazy: () => import("../routes/my-booking") },
      ],
    },
  ],
};

const staffRoutes: RouteObject = {
  path: "staff",
  middleware: [requireStaff],
  Component: StaffLayout,
  children: [
    { index: true, loader: () => redirect("/staff/orders") },
    { path: "orders", lazy: () => import("../routes/staff-orders") },
    { path: "bookings", lazy: () => import("../routes/staff-bookings") },
    { path: "dishes", lazy: () => import("../routes/staff-dishes") },
    { path: "dishes/new", lazy: () => import("../routes/staff-dish") },
    { path: "dishes/:id", lazy: () => import("../routes/staff-dish") },
    { path: "categories", lazy: () => import("../routes/staff-categories") },
    { path: "tables", lazy: () => import("../routes/staff-tables") },
  ],
};

const unknownRoute: RouteObject = {
  path: "*",
  loader: () => {
    throw data(null, { status: 404 });
  },
};

const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    HydrateFallback: StartScreen,
    children: [{ ErrorBoundary: RouteFailure, children: [...publicRoutes, visitorRoutes, accountRoutes, staffRoutes, unknownRoute] }],
  },
];

export const router = createBrowserRouter(routes, {
  getContext: () => new RouterContextProvider(new Map([[storeContext, store]])),
});
