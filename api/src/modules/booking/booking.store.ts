import type { Booking, BookingInput, BookingStatus, Reschedule } from "@chebrets/contracts";
import type { Types } from "mongoose";

import { inTransaction, uniqueOr } from "../../core/database.js";
import { Failure } from "../../core/failure.js";
import type { Owned } from "../../core/ownership.js";

import { type BookingFields, bookingModel } from "./booking.model.js";
import { slotModel } from "./slot.model.js";
import { type TableFields, tableModel } from "./table.model.js";

type BookedTable = Booking["table"];

export interface Claim {
  tableId: string;
  date: string;
  slots: string[];
}

export interface NewBooking {
  guestId: string;
  input: BookingInput;
  table: BookedTable;
  slots: string[];
}

export interface MovedBooking {
  id: string;
  visit: Reschedule;
  table: BookedTable;
  slots: string[];
}

export interface StatusChange {
  id: string;
  from: BookingStatus;
  to: BookingStatus;
  isReleasing: boolean;
}

export interface BookingStore {
  listOwn(guestId: string): Promise<Booking[]>;
  listOn(date: string): Promise<Booking[]>;
  find(id: string): Promise<Owned<Booking> | null>;
  takenTables(time: Omit<Claim, "tableId">, exceptBookingId?: string): Promise<string[]>;
  create(booking: NewBooking): Promise<Booking>;
  reschedule(booking: MovedBooking): Promise<Booking | null>;
  changeStatus(change: StatusChange): Promise<Booking | null>;
}

type Stored<Fields> = Fields & { _id: Types.ObjectId };
type StoredBooking = Stored<Omit<BookingFields, "table"> & { table: Stored<TableFields> }>;

const tableTaken = () => new Failure("CONFLICT", "Цей столик щойно зайняли. Оберіть інший столик або час");

function toBooking(stored: StoredBooking): Booking {
  const { table, date, startTime, durationMinutes, guests, contactName, contactPhone, note, status } = stored;

  return {
    id: stored._id.toString(),
    table: { id: table._id.toString(), label: table.label, zone: table.zone },
    date,
    startTime,
    durationMinutes,
    guests,
    contactName,
    contactPhone,
    note,
    status,
  };
}

const withTable = { path: "table" } as const;

async function claimSlots(bookingId: Types.ObjectId | string, { tableId, date, slots }: Claim): Promise<void> {
  const { matchedCount } = await tableModel.updateOne({ _id: tableId }, { wasBooked: true });

  if (matchedCount === 0) {
    throw tableTaken();
  }

  await slotModel.insertMany(slots.map((time) => ({ table: tableId, date, time, booking: bookingId })));
}

export const bookingStore: BookingStore = {
  async listOwn(guestId) {
    const stored = await bookingModel.find({ guestId }).sort({ date: -1, startTime: -1 }).populate<StoredBooking>(withTable).lean();

    return stored.map(toBooking);
  },

  async listOn(date) {
    const stored = await bookingModel.find({ date }).sort({ startTime: 1 }).populate<StoredBooking>(withTable).lean();

    return stored.map(toBooking);
  },

  async find(id) {
    const stored = await bookingModel.findById(id).populate<StoredBooking>(withTable).lean();

    return stored && { guestId: stored.guestId.toString(), item: toBooking(stored) };
  },

  async takenTables({ date, slots }, exceptBookingId) {
    const isOther = exceptBookingId ? { booking: { $ne: exceptBookingId } } : {};
    const taken = await slotModel.distinct("table", { date, time: { $in: slots }, ...isOther });

    return taken.map(String);
  },

  async create({ guestId, input, table, slots }) {
    const { tableId, ...details } = input;

    const saving = inTransaction(async () => {
      const stored = await bookingModel.insertOne({ ...details, guestId, table: tableId, status: "booked" });

      await claimSlots(stored._id, { tableId, date: input.date, slots });

      return stored._id.toString();
    });

    return { ...details, id: await uniqueOr(tableTaken(), saving), table, status: "booked" };
  },

  async reschedule({ id, visit, table, slots }) {
    const { tableId, ...time } = visit;

    const moving = inTransaction(async () => {
      const stored = await bookingModel
        .findOneAndUpdate({ _id: id, status: "booked" }, { ...time, table: table.id }, { returnDocument: "after" })
        .populate<StoredBooking>(withTable)
        .lean();

      if (!stored) {
        return null;
      }

      await slotModel.deleteMany({ booking: id });
      await claimSlots(id, { tableId, date: visit.date, slots });

      return toBooking(stored);
    });

    return uniqueOr(tableTaken(), moving);
  },

  changeStatus({ id, from, to, isReleasing }) {
    return inTransaction(async () => {
      const stored = await bookingModel
        .findOneAndUpdate({ _id: id, status: from }, { status: to }, { returnDocument: "after" })
        .populate<StoredBooking>(withTable)
        .lean();

      if (stored && isReleasing) {
        await slotModel.deleteMany({ booking: id });
      }

      return stored && toBooking(stored);
    });
  },
};
