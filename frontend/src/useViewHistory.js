// useViewHistory.js
//
// Makes the browser Back button behave like an app instead of exiting the
// site. Tab changes push a history entry (App.jsx's navigate()), but a shell
// reads `initialNav` in a useState initialiser, which runs once, at mount; a
// popstate that changed the URL would never move the view. useNavSync follows
// the URL when Back or Forward changes it. Both shells use it, so web and
// phone cannot diverge in how they navigate.

import { useEffect } from 'react';

/** Keeps a tab-style view in sync with the URL the router owns.
 *
 * `fromUrl` is what the URL currently says (App.jsx's `initialNav`),
 * `current` is the app's own nav state, `apply` sets it. Runs only when the
 * two genuinely disagree, so a user's own click -- which sets local state
 * and pushes the URL in the same tick -- never triggers a redundant second
 * set. Deliberately keyed on the URL alone: this exists to FOLLOW the URL
 * when something else changes it (Back/Forward), not to fight local state a
 * click already set. */
export function useNavSync(fromUrl, current, apply) {
  useEffect(() => {
    if (fromUrl && fromUrl !== current) apply(fromUrl);
  }, [fromUrl]);   // eslint-disable-line react-hooks/exhaustive-deps
}
