# About page reading-flow review

## Source review findings

- The About page has one shared hero followed by a two-choice track selector: professional/academic or personal journey.
- The two tracks are mutually exclusive in the render tree. The professional content does not remain stacked beneath the personal timeline, and vice versa.
- The professional track presents six ordered sections: overview, academic path, areas of interest, projects/ecosystem, learning/development, and vision/methodology.
- A compact horizontally scrollable in-page navigator links to all six professional sections, retains readable intrinsic labels, exposes visible keyboard focus, and uses scroll margin so targets are not obscured by the sticky header.
- The personal track presents five chronological milestones with separately authored Arabic and English content.
- Track controls expose their active state with `aria-pressed`; the navigation has a localized accessible label and the selected track is shareable as `?track=journey`.
- Long-form narrative is retained. No arbitrary max-height, line clamp or page-height cap is applied to the About content; the layout uses responsive typography, cards, timeline markers and mobile stacking.
- CV actions remain distinct from the narrative and point to the localized print-ready documents.

## Decision

The long page height is not itself a defect: the content is long-form biography and academic/professional evidence. Do not shorten verified content or add an arbitrary height cap. Improve scanability through section headings, milestones, spacing and the two-track navigation.

## Verification still required

The existing About regression suite checks track exclusivity, URL state, milestone preservation, responsive CV output, all six section anchors, horizontal overflow behavior and sticky-header scroll offset. The previously verified About capture was scoped to an earlier SHA; a new candidate capture at 375px/1440px in Arabic/English and dark/light, plus manual reading/keyboard review, is still required before marking the visual review verified.
