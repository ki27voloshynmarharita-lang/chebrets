import type { BookingInput, Table, Viewer } from "@chebrets/contracts";
import { beforeEach, describe, expect, it } from "vitest";

import { type BookingService, createBookingService } from "../src/modules/booking/booking.service.js";

import { fakeBookings } from "./fakes/bookings.js";
import { fakeTables } from "./fakes/tables.js";

const GUEST: Viewer = { id: "guest-1", role: "guest" };
const OTHER_GUEST: Viewer = { id: "guest-2", role: "guest" };
const STAFF: Viewer = { id: "staff-1", role: "staff" };

const table = (id: string, seats: number, isActive = true): Table => ({ id, label: id, seats, zone: "hall", isActive });

const SMALL = table("small", 2);
const LARGE = table("large", 6);
const CLOSED = table("closed", 6, false);

const input = (changes: Partial<BookingInput> = {}): BookingInput => ({
  tableId: LARGE.id,
  date: "2030-05-11",
  startTime: "18:00",
  durationMinutes: 120,
  guests: 4,
  contactName: "Тест Тестенко",
  contactPhone: "+380500000000",
  note: "",
  ...changes,
});

const withCode = (failureCode: string) => expect.objectContaining({ failureCode }) as unknown;

let service: BookingService;

beforeEach(() => {
  service = createBookingService({
    bookings: fakeBookings(),
    tables: fakeTables([SMALL, LARGE, CLOSED]),
    now: () => new Date("2030-05-10T09:00:00Z"),
  });
});

describe("створення бронювання", () => {
  it("другий візит за той самий столик із накладанням відхиляється", async () => {
    await service.create(GUEST, input());

    await expect(service.create(OTHER_GUEST, input({ startTime: "19:30" }))).rejects.toEqual(withCode("CONFLICT"));
  });

  it("візит одразу після попереднього дозволено", async () => {
    await service.create(GUEST, input());

    await expect(service.create(OTHER_GUEST, input({ startTime: "20:00" }))).resolves.toMatchObject({ status: "booked" });
  });

  it("гостей може бути рівно стільки, скільки місць, але не більше", async () => {
    await expect(service.create(GUEST, input({ guests: 6 }))).resolves.toMatchObject({ guests: 6 });
    await expect(service.create(GUEST, input({ guests: 7, date: "2030-05-12" }))).rejects.toMatchObject({
      fields: { guests: expect.any(String) as string },
    });
  });

  it("закритий столик не бронюється", async () => {
    await expect(service.create(GUEST, input({ tableId: CLOSED.id }))).rejects.toEqual(withCode("CONFLICT"));
  });

  it("візит поза годинами роботи відхиляється", async () => {
    await expect(service.create(GUEST, input({ startTime: "21:00" }))).rejects.toEqual(withCode("VALIDATION"));
  });
});

describe("вільні столики", () => {
  it("пропонуються лише відкриті й достатньо місткі, із позначкою зайнятих", async () => {
    await service.create(GUEST, input());

    const offers = await service.offers({ date: "2030-05-11", startTime: "19:00", durationMinutes: 60, guests: 2 });

    expect(offers.map(({ id, isFree }) => [id, isFree])).toEqual([
      [SMALL.id, true],
      [LARGE.id, false],
    ]);
  });

  it("під час перенесення власний столик вважається вільним", async () => {
    const { id } = await service.create(GUEST, input());

    const offers = await service.offers({ date: "2030-05-11", startTime: "19:00", durationMinutes: 60, guests: 5, bookingId: id });

    expect(offers).toMatchObject([{ id: LARGE.id, isFree: true }]);
  });
});

describe("доступ до бронювання", () => {
  it("чуже бронювання гість не бачить, персонал бачить", async () => {
    const { id } = await service.create(GUEST, input());

    await expect(service.find(OTHER_GUEST, id)).rejects.toEqual(withCode("NOT_FOUND"));
    await expect(service.find(STAFF, id)).resolves.toMatchObject({ id });
  });

  it("чуже бронювання гість не може ані скасувати, ані перенести", async () => {
    const { id } = await service.create(GUEST, input());

    await expect(service.changeStatus(OTHER_GUEST, id, "cancelled")).rejects.toEqual(withCode("NOT_FOUND"));
    await expect(service.reschedule(OTHER_GUEST, id, input({ startTime: "12:00" }))).rejects.toEqual(withCode("NOT_FOUND"));
  });

  it("гість не може відмітити візит замість персоналу", async () => {
    const { id } = await service.create(GUEST, input());

    await expect(service.changeStatus(GUEST, id, "seated")).rejects.toEqual(withCode("FORBIDDEN"));
  });
});

describe("зміна бронювання", () => {
  it("скасування звільняє столик для інших", async () => {
    const { id } = await service.create(GUEST, input());

    await service.changeStatus(GUEST, id, "cancelled");

    await expect(service.create(OTHER_GUEST, input())).resolves.toMatchObject({ status: "booked" });
  });

  it("візит можна зсунути на час, що частково збігається з попереднім", async () => {
    const { id } = await service.create(GUEST, input());

    await expect(service.reschedule(GUEST, id, input({ startTime: "19:00" }))).resolves.toMatchObject({ startTime: "19:00" });
  });

  it("перенести візит на зайнятий час не можна", async () => {
    await service.create(OTHER_GUEST, input({ startTime: "20:00" }));
    const { id } = await service.create(GUEST, input());

    await expect(service.reschedule(GUEST, id, input({ startTime: "19:00" }))).rejects.toEqual(withCode("CONFLICT"));
    await expect(service.find(GUEST, id)).resolves.toMatchObject({ startTime: "18:00" });
  });

  it("скасоване бронювання вже не перенести", async () => {
    const { id } = await service.create(GUEST, input());

    await service.changeStatus(GUEST, id, "cancelled");

    await expect(service.reschedule(GUEST, id, input({ startTime: "12:00" }))).rejects.toEqual(withCode("CONFLICT"));
  });
});
