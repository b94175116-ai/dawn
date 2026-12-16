# CAPRI RADIO

## Try it before configuring music

Open the unpublished standard homepage with `?radio=preview&pb=0`. With no tracks configured, open the bottom-left wave and choose one or more non-sensitive audio files you have permission to play. Tap Play, then use the store menu, search and cart. The test files stay in that document as local object URLs. Refreshing discards them. The picker is unavailable on the published theme. This is a normal storefront tab with Shopify scripts, so use test files only.

## Configure the real playlist

1. In Shopify **Content → Files**, upload audio you hold streaming rights for. These files have public URLs. Copy a direct HTTPS file URL. MP3 is a good starting format. For external hosting, use a stable public link that supports byte-range requests for seeking.
2. In **Online Store → Themes → Customize**, choose **CAPRI RADIO** near the footer. Add one **Track** block per file and paste its URL. Enter the title and artist if desired. Drag blocks to set playback order. The blocks form a single ordered playlist.
3. Set visibility, mobile display, text, playlist, colours, corner and edge spacing. Save on the unpublished theme. No valid tracks means no shopper-facing control. Test in the standalone preview, outside the editor.

## Playback and limits

- Open the wave, then press Play or select a track. Repeat loops the current track. Shuffle skips to another track. Use device volume if the browser does not support volume adjustment. Escape or a tap outside closes the panel.
- After playback starts, compatible same-origin Dawn links and search results keep the audio element mounted. Native filters and variant selectors stay in control. A link can opt out with `data-no-radio`.
- Full reloads, accounts, checkout, external sites, alternate templates including private studio, embedded editor sessions and pages requiring unsupported scripts may interrupt audio. Checkout is never embedded or intercepted. Test any new apps, tracking or custom sections with the radio playing before release.
- For configured tracks the browser stores track URL, playback position, volume, shuffle and repeat locally under `capri.radio.v1`. After a reload, press Play to resume. Storage is per browser and origin and may be cleared or blocked. OS audio interruptions, power saving and background tabs can pause playback.
