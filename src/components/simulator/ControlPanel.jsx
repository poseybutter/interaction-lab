import { colors, lightColors, typography } from '../../styles/tokens.js'
import { Slider, OptionGroup, SectionLabel } from '../ui/index.jsx'
import { EASING_OPTIONS, PLAYBACK_OPTIONS, TRIGGER_OPTIONS, PLAY_COUNT_OPTIONS } from '../../data/presets.js'

export function ControlPanel({ config, onChange, onReset, darkMode }) {
  const c = darkMode ? colors : lightColors
  const update = (key, value) => onChange({ ...config, [key]: value })

  return (
    <div style={{ borderLeft: `1px solid ${c.border}`, overflowY: 'auto', padding: 20, width: 300, flexShrink: 0 }}>
      <div style={{ fontSize: 10, color: c.textDim, fontFamily: typography.fontMono, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>Parameters</div>
      <div style={{ marginBottom: 24 }}>
        <SectionLabel darkMode={darkMode}>Motion</SectionLabel>
        <Slider label="Duration" value={config.duration} min={0.1} max={2}   step={0.05} unit="s"  onChange={v => update('duration', v)} darkMode={darkMode} />
        <Slider label="Delay"    value={config.delay}    min={0}   max={1}   step={0.05} unit="s"  onChange={v => update('delay', v)}    accentColor={c.purpleLight} darkMode={darkMode} />
        <Slider label="Distance" value={config.distance} min={0}   max={100} step={5}    unit="px" onChange={v => update('distance', v)} accentColor={c.amber} darkMode={darkMode} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <SectionLabel darkMode={darkMode}>Easing</SectionLabel>
        <OptionGroup options={EASING_OPTIONS} value={config.easing} onChange={v => update('easing', v)} darkMode={darkMode} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <SectionLabel darkMode={darkMode}>Playback</SectionLabel>
        <OptionGroup options={PLAYBACK_OPTIONS} value={config.playback} onChange={v => update('playback', v)} darkMode={darkMode} />
        {config.playback === 'stagger' && (
          <div style={{ marginTop: 12 }}>
            <Slider label="Stagger" value={config.stagger} min={0.02} max={0.5} step={0.02} unit="s" onChange={v => update('stagger', v)} accentColor={c.green} darkMode={darkMode} />
          </div>
        )}
      </div>
      <div style={{ marginBottom: 24 }}>
        <SectionLabel darkMode={darkMode}>Play Count</SectionLabel>
        <OptionGroup options={PLAY_COUNT_OPTIONS} value={config.playCount} onChange={v => update('playCount', v)} darkMode={darkMode} />
      </div>
      <div style={{ marginBottom: 24 }}>
        <SectionLabel darkMode={darkMode}>Trigger</SectionLabel>
        <OptionGroup options={TRIGGER_OPTIONS} value={config.trigger} onChange={v => update('trigger', v)} darkMode={darkMode} />
      </div>
      <button onClick={onReset} style={{ width: '100%', padding: '8px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', color: c.textDim, fontSize: 11, cursor: 'pointer', fontFamily: typography.fontMono, transition: 'all 0.15s' }}>
        RESET TO DEFAULT
      </button>
    </div>
  )
}