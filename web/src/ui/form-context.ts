import { createContext, use } from "react";

interface FormState {
  fields: Record<string, string>;
  isBusy: boolean;
}

export const FormStateContext = createContext<FormState>({ fields: {}, isBusy: false });

export const useFormState = () => use(FormStateContext);
