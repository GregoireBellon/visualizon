import { dynamic } from "@solidjs/web";
import type { ParentProps } from "solid-js";

const headingStyles = {
  1: "text-[clamp(2rem,5vw,3rem)] leading-[1.12] font-bold tracking-[-0.035em]",
  2: "text-2xl leading-tight",
} as const;

export function Heading(props: ParentProps<{ level: keyof typeof headingStyles; id?: string }>) {
  const Tag = dynamic(() => (props.level === 1 ? "h1" : "h2"));
  return (
    <Tag id={props.id} class={headingStyles[props.level]}>
      {props.children}
    </Tag>
  );
}
