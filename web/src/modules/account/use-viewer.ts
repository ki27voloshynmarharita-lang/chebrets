import type { Account } from "@chebrets/contracts";
import { useSelector } from "react-redux";

import type { SharedState } from "../../lib";

export const useViewer = (): Account | undefined => useSelector(({ session }: SharedState) => session?.account);
