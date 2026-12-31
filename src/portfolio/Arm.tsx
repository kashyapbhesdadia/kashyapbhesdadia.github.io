import type { ReactNode } from "react";
import type { HandName } from "./typing";

// Moves an arm together with its hand. The movement is planned in typing.ts.
export function SwingingArm({ name, children }: { name: HandName; children: ReactNode }) {
  return <g data-move={`arm-${name}`}>{children}</g>;
}
