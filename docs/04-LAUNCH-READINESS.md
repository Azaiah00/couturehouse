# December 28 preview

The private version adds production and technology work to the beauty portfolio. Preserve the separate salon routes and existing identity. The inquiry still goes through the same Netlify form. There has been no production release.

## What passed locally

- The static Netlify build, TypeScript and targeted lint passed. The release and HTML suites passed all 14 tests.
- On Chromium and WebKit, tested home, agency, work, studio services, organizations, services, project inquiry and booking suite at 320, 390, 768 and 1440 CSS pixels. All 64 combinations stayed within the viewport.
- Tested keyboard use, selection, workflow reset, staff tasks and inquiry routing. Simulated a failed submission followed by a success in both browsers. No live delivery was attempted.
- Corrected two contrast findings. Ten Chromium automated accessibility checks on the five key pages at 390 and 1440 passed under the selected rules. No accessibility certification is implied.
- Reviewed the one-page profile, links and content against public case studies. The examples in the interactive desk are fictional. No private pitches, client records or contacts belong in the public build.

## Before release

1. Fred approves the public wording, existing media rights and profile. Azaiah checks for upstream changes, merges into the studio repository and keeps a rollback version.
2. Check the portfolio, keyboard, motion preferences, booking, audio and video on a phone and with a screen reader. Test the deployed form with permission and confirm receipt.
3. Verify the domain, redirects, static pages, missing-page behavior, search metadata, robots, sitemap, privacy and existing analytics on the approved release. Retest the public booking and inquiry routes.
4. Count qualified inquiries by service and compare them with actual bookings after a month. A click or a form test cannot establish a sale.

## Release check, December 28

Fred approved publication and named the portfolio changes. The independent release folder matched the production commit f74b2fb byte for byte before applying this extension. The approved source and the previous version remain in Git. Use a forward correction in the production branch for any subsequent issue.

The final local build passed all 17 tests including the analytics queue and current gallery checks. TypeScript and lint on changed components passed. All 22 declared routes had unique titles, self-canonicals, search descriptions, social metadata and sitemap entries. Checked 1,297 internal references including anchors and assets. All 13 external destinations returned HTTP 200. An HTTP response does not prove a booking or sale.

Chromium and WebKit checked all 22 pages at 320, 390, 768 and 1440 CSS pixels with reduced motion. The 176 checks passed with no horizontal page overflow. The expanded contrast check found seven affected pages. After correcting surface-specific colors and the desktop wordmark, all 44 selected axe checks passed. Tested keyboard activation, a gallery accessibility tree, the booking demo, customization, audio and video playback, service routing, workflow decisions, reset and local error and success responses. The test used synthetic data only. These results cover emulated sizes. Hardware, human screen reader use and visitor performance data need separate confirmation. Recheck production delivery after publication.

## December 29 • Portfolio, gallery and inbox release
The static build rendered 24 routes. TypeScript, scoped ESLint and 24 site tests passed. Chrome and WebKit tested the two new pages at 320, 390, 768, 1024 and 1440 CSS pixels, including reduced motion, horizontal fit, target sizes, local queue, missing details, mixed requests, duplicate stop, reset and both service inquiry paths. Both browsers started playback for all five local examples. The campaign-only list has two options when the review manifest is absent. No private review assets are in dist. No form was submitted. Review on physical devices, check captions, rights and audio, and recheck live canonical URLs, events and inquiry delivery before publishing. The final build passed 288 viewport checks across 24 routes, 6 widths and 2 engines. The inquiry test used simulated failure and success. All website cards use 8:5 captures. The All Things Locs team section replaces the softer hero. Washington WizKids retains its last working capture because the latest automated navigation showed an error shell. The destination rendered its actual home page and headlines in regular Chrome. A production check also found an unbounded gap on the last desktop card. Matched both column gaps and retested through 2560 CSS pixels.

Employer-only samples use one random view link per clip until the end of January 31 Eastern. Anyone with a link can view or copy that video until expiry. The function has no listing, no writes and no access path to BidDesk. Delete the three studio-screeners objects when review ends. The public site exposes neither footage nor keys for these examples.
