import { lazy } from 'react';

// Each preview is code-split so the marketing site never loads preview code.
export const previews = {
  tayznfit: lazy(() => import('./tayznfit/index.jsx')),
  equimanage: lazy(() => import('./equimanage/index.jsx')),
  'smart-ledger': lazy(() => import('./smart-ledger/index.jsx')),
  'buzzpulse-poster': lazy(() => import('./buzzpulse-poster/index.jsx')),
  'talha-traders': lazy(() => import('./talha-traders/index.jsx')),
  'privacy-shield': lazy(() => import('./privacy-shield/index.jsx')),
  'mazher-land-records': lazy(() => import('./mazher-land-records/index.jsx')),
  'smart-leatherdyebot': lazy(() => import('./smart-leatherdyebot/index.jsx')),
};
