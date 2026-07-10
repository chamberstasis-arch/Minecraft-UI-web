import type { ComponentProps } from "react";
import { SingleSlot } from "./SingleSlot";

export function ResultSlot(props: ComponentProps<typeof SingleSlot>) {
  return <SingleSlot {...props} />;
}
