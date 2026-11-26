import type { Rule, StringRule } from "sanity";

/**
 * New Wings may describe IMAX-style technology but must never use the IMAX name.
 * This only warns, so an editor can still save while they fix the wording.
 */
export const noImaxName = <R extends StringRule>(rule: R) =>
  rule
    .custom((value) =>
      typeof value === "string" && /\bimax\b/i.test(value)
        ? "Please don't use the IMAX name. Describe the technology instead."
        : true,
    )
    .warning();

/** Every photo needs a plain description, for Google and for people using screen readers. */
export const photoFields = [
  {
    name: "alt",
    title: "What the photo shows",
    type: "string",
    description: 'Example: "Twelve recliners in a private theatre, Whitefield, Bangalore".',
    validation: (rule: Rule) => rule.required().min(10).max(140),
  },
];
