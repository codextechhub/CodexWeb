# CLAUDE - CodexWeb

## Design starts in Figma

No screen, component or visual change is built or changed until its design
exists in Figma. Figma is where a design is decided; the code follows it.

No Figma file exists for this site yet. Draw the page in Figma first, in a
file named after the site, and build from the components made there.

Before touching a design:

1. Find the screen or component in Figma. If it is not there, draw it in Figma
   first, from the library's components, and have it agreed before writing code.
2. Build it from the code components that match the library's components (the
   Figma Button is `Button`, the Figma Input is `Input`, and so on), not from
   hand-written styles that only look the same.
3. If the design needs something the library does not have, add it to the
   Figma library first, then build its code counterpart.
4. If the code and Figma disagree, stop and ask which is right. Do not quietly
   build a third version.
5. When a code change alters an official component, update the Figma component
   in the same piece of work, so the two never drift.

For example: a new "Refund payer" drawer is wanted. Draw it in Figma using the
library's Form field, Input and Button, agree it, then build it with
`CustomInput`, `SearchSelect` and `Button`. A drawer that appears in code first,
with its own grey labels and a 36px dropdown, is exactly the drift this rule
prevents.

Read Figma through the Figma connector (`get_design_context`,
`get_screenshot`, `get_variable_defs`) rather than guessing from memory.
