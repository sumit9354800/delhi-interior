import { Fragment } from "react";

/** "Homes that feel *quietly extraordinary*": starred words become italic, "|" is a line break from 768px. */
export function Rich({ text }: { text: string }) {
  const lines = (part: string) => part.split("|").map((t, i) => <Fragment key={i}>{i > 0 && <> <br className="hidden md:block" /></>}{t}</Fragment>);
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{lines(part)}</em> : <Fragment key={i}>{lines(part)}</Fragment>))}</>;
}
