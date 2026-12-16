# CAPRI private preview

1. On a trusted device, extract the ZIP. Open the unpublished Shopify preview in a normal browser tab with `?view=studio&pb=0` after the domain. Use the standalone preview, outside the theme editor.
2. On desktop choose **Folder** and select the extracted parent containing branding, models and products. A browser may call this “upload” when asking for folder permission. CAPRI reads the files locally.
3. On phones use **Files**. Copy the 18 required PNGs into one folder in Files if needed, then select them together. Keep original filenames. Avoid the photo library if it renames or converts files.
4. Leave **Remember** checked. After import, scroll below the black symbol to check the save message. Reopen the same preview in the same browser profile to restore automatically. No Shopify configuration is required.

## Which files?

- Branding — `preferred-leftmost-wordmark-black.png` and `primary-symbol-white.png`.
- Models — black-outfit and white-outfit.
- Products — black-long-sleeve, black-tee, white-tee, black-shorts, black-shorts-set and white-shorts-set.

For every model and product include both `-front.png` and `-back.png`. Ignore reference sheets and extra logos.

## Replace or remove

At the bottom of the preview choose **Replace Assets** and select a complete set. Missing, duplicate or unreadable images leave the saved set unchanged. If storage is full or blocked, the preview works temporarily. Uncheck **Remember** for a temporary import. Refreshing discards temporary changes and may bring back a previously saved set.

Choose **Clear Saved Assets** and confirm to delete the saved set for this origin. Close other preview tabs. If deletion fails or the link has expired, clear site data for the old preview domain in browser settings. This may also remove cookies. Original files on your device are unaffected.

## Privacy and limits

The importer saves only the required image bytes in this browser's IndexedDB. It does not upload them, sync devices or store them in Shopify Files or Git. Keep the originals. Browser cleanup, low disk space or private browsing may erase storage. A new device, profile or origin (protocol, hostname or port) needs a new import. Changing a path or query alone does not change origin. Expiring Shopify preview domains can strand old data, so clear it before retiring a link.

This is local storage, not an encrypted vault. Anyone using the browser profile, privileged extensions and other scripts running on the same origin could access it. A preview-specific browser policy restricts scripts and frames, so pixels, app widgets and preview tools may be unavailable in studio. The policy cannot control other pages on the same origin. Use a dedicated browser profile without extensions, avoid shared computers and clear data after review. Use the ordinary preview for shopping and app tests.
