import type { Booking, BookingInput, BookingStatus, Reschedule, Table, TableInput, TableOffer, VisitQuery } from "@chebrets/contracts";

import { api } from "../../lib";

interface StatusChange {
  id: string;
  status: BookingStatus;
}

const bookingApi = api.injectEndpoints({
  endpoints: (build) => ({
    offers: build.query<TableOffer[], VisitQuery>({
      query: (visit) => ({ path: "/availability", query: { ...visit } }),
    }),
    ownBookings: build.query<Booking[], undefined>({
      query: () => ({ path: "/bookings" }),
    }),
    dayBookings: build.query<Booking[], string>({
      query: (date) => ({ path: "/staff/bookings", query: { date } }),
    }),
    booking: build.query<Booking, string>({
      query: (id) => ({ path: `/bookings/${id}` }),
    }),
    createBooking: build.mutation<Booking, BookingInput>({
      query: (body) => ({ path: "/bookings", method: "POST", body }),
    }),
    reschedule: build.mutation<Booking, { id: string; visit: Reschedule }>({
      query: ({ id, visit }) => ({ path: `/bookings/${id}`, method: "PUT", body: visit }),
    }),
    moveBooking: build.mutation<Booking, StatusChange>({
      query: ({ id, status }) => ({ path: `/bookings/${id}/status`, method: "PATCH", body: { status } }),
    }),
    tables: build.query<Table[], undefined>({
      query: () => ({ path: "/tables" }),
    }),
    saveTable: build.mutation<Table, { id: string | undefined; input: TableInput }>({
      query: ({ id, input }) => ({ path: id ? `/tables/${id}` : "/tables", method: id ? "PUT" : "POST", body: input }),
    }),
    removeTable: build.mutation<null, string>({
      query: (id) => ({ path: `/tables/${id}`, method: "DELETE" }),
    }),
  }),
});

const { endpoints } = bookingApi;
const FRESH = { subscribe: false, forceRefetch: true };
const UNTRACKED = { track: false };

export const listOffers = (visit: VisitQuery) => endpoints.offers.initiate(visit, FRESH);
export const listOwnBookings = () => endpoints.ownBookings.initiate(undefined, FRESH);
export const listDayBookings = (date: string) => endpoints.dayBookings.initiate(date, FRESH);
export const findBooking = (id: string) => endpoints.booking.initiate(id, FRESH);
export const createBooking = (input: BookingInput) => endpoints.createBooking.initiate(input, UNTRACKED);
export const rescheduleBooking = (id: string, visit: Reschedule) => endpoints.reschedule.initiate({ id, visit }, UNTRACKED);
export const moveBooking = (change: StatusChange) => endpoints.moveBooking.initiate(change, UNTRACKED);

export const listTables = () => endpoints.tables.initiate(undefined, FRESH);
export const saveTable = (input: TableInput, id?: string) => endpoints.saveTable.initiate({ id, input }, UNTRACKED);
export const removeTable = (id: string) => endpoints.removeTable.initiate(id, UNTRACKED);
