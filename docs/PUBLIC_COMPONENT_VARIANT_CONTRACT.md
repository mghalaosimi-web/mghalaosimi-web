# Public UI primitive and interaction contract

## Primitives

| Primitive | Variants | Responsibilities |
|---|---|---|
| `PublicButton` | primary, secondary, quiet, danger × sm/md/lg | Native button semantics, visible focus, disabled state and `aria-busy` during loading |
| `PublicCard` | surface, raised, outline, muted | Consistent surface/border/radius treatment while retaining semantic article/section/div selection |
| `PublicField` | native input types | Associated label, generated stable ID, optional hint/error, `aria-describedby` and `aria-invalid` |
| `PublicTextarea` | native textarea | Same field contract with a resizable multiline control |

## Adoption

The bilingual contact form is the first migrated consumer. It uses the shared field, textarea and button primitives; the secure contact panel uses PublicCard. Existing page-specific layout and visual composition remain in their owning CSS modules.

## Accessibility requirements

- Never remove native form constraints, input types, consent requirements or server-side validation.
- Error text must be associated with its control; field-level errors use `role=alert`.
- Every interactive control retains a visible `:focus-visible` state and a minimum 44px target at the default size.
- Loading disables duplicate submission and exposes `aria-busy`.
- Cards are not interactive by default and do not introduce nested links or buttons.
- Variants use M.GH.AL theme tokens; do not introduce a new color palette or green brand accent.

## Extension rules

Add a variant only when at least two real consumers need it. Do not force gallery, editorial, document or organization cards into one visual template; keep page-specific composition while sharing primitive interaction behavior.
