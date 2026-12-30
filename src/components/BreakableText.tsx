import { Fragment } from "react";

/**
 * Inserts a zero-width word-break opportunity (<wbr />) after forward slashes
 * so slash-joined technical terms (e.g. "chemical/mechanical") wrap cleanly
 * without forcing large justification gaps on the preceding line.
 */
export function BreakableText({ text }: { text: string }) {
  if (!text.includes("/")) {
    return <>{text}</>;
  }

  const parts = text.split("/");
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part}
          {index < parts.length - 1 && (
            <>
              /<wbr />
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}
