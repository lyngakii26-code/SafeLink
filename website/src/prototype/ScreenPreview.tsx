import { useMemo } from 'react';
import { presetState, type PresetId } from './presets';
import PhoneApp from './PhoneApp';

/** A static, non-interactive render of one prototype screen, used in the case study. */
export default function ScreenPreview({ screen }: { screen: PresetId }) {
  const state = useMemo(() => presetState(screen, 'en'), [screen]);
  return (
    <div className="phone-preview pointer-events-none select-none" inert aria-hidden>
      <PhoneApp state={state} dispatch={() => undefined} />
    </div>
  );
}
