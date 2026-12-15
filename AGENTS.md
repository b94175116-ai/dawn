# CAPRI storefront

## Development

- Work only on `capri-storefront`. Verify the branch and remote head first. Preserve merchant edits and use the existing review PR. Never merge, publish, switch the live theme or deploy elsewhere without explicit permission.
- Treat review requests as read-only for design and settings. Present evidence and recommendations before implementing visual changes. Commits may sync to the unpublished Shopify theme.
- Keep campaigns, images, links, typography, colors, spacing and layout editable in Shopify. Use section schema, presets, blocks and Dawn theme settings. Do not hardcode promotions or preview links. Keep empty editorial frames hidden from shoppers and usable in the editor.
- Preserve Dawn commerce components, localized routes, app blocks, responsive media, focus management, keyboard navigation, accessible labels and reduced motion. Check section reordering and reloads in the editor when available.

## Visual and functional checks

1. Before editing storefront files, verify the supplied Shopify preview is the intended unpublished theme. If expired, gated or mismatched, report the blocker and request a fresh preview. Keep session data and screenshots outside Git.
2. Automatically capture browser screenshots before and after each storefront change. Use matching desktop 1440 × 900 and touch mobile 390 × 844 views, with an additional 320 px overflow check. Record the commit, route, viewport and state. Capture the homepage, affected templates and open interactive states. Wait for fonts and images, scroll through reveal animations and capture below the fold. Save paired before/after images outside the theme. For reviews or docs alone, capture only a baseline.
3. Confirm preview synchronization before comparing. Inspect both sets for clipping, image crops, text contrast, tap targets, focus, layout shifts and preview toolbar interference. Report differences with screenshots. Distinguish browser emulation and local fixtures from real devices and Shopify results.
4. In an isolated session exercise navigation, search, sorting, filtering, slides, product media, available and unavailable variants, add to cart, quantity changes, removal and checkout handoff where available. Restore the test cart. Never place an order, send a form or enter payment details. Report missing data and untested paths explicitly.
5. Run Shopify Theme Check and git diff --check on theme changes. Compare warnings with the baseline. Report regressions, limitations, branch and PR status. End replies with a concise copyable ChatGPT handoff describing findings and the next decision.
