import React, { useEffect } from 'react';
import { useShield } from '../state';
import Browser from '../Browser';
import Site from '../Site';

export default function Live() {
  const { setInspecting } = useShield();
  useEffect(() => setInspecting(false), [setInspecting]);

  return (
    <Browser urlPath="overview">
      <Site siteId="live" />
    </Browser>
  );
}
