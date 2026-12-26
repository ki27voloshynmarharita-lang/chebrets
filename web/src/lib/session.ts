import { type Session, sessionSchema } from "@chebrets/contracts";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SessionState = Session | null;

export const storedSessionSchema = sessionSchema.nullable();

const sessionSlice = createSlice({
  name: "session",
  initialState: (): SessionState => null,
  reducers: {
    sessionOpened: (_state, { payload }: PayloadAction<Session>) => payload,
    sessionClosed: () => null,
  },
});

export const { sessionOpened, sessionClosed } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;
