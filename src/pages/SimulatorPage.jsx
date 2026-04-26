import { useState, useCallback } from 'react'
import { colors, lightColors, typography, layout } from '../styles/tokens.js'
import { DEFAULT_CONFIG, PRESETS } from '../data/presets.js'
import { PresetSidebar } from '../components/simulator/PresetSidebar.jsx'
import { PreviewPanel } from '../components/simulator/PreviewPanel.jsx'
import { ControlPanel } from '../components/simulator/ControlPanel.jsx'
import { CodePanel } from '../components/ui/index.jsx'

export default function SimulatorPage({ darkMode }) {
  const c = darkMode ? colors : lightColors
  const [config, setConfig] = useState(DEFAULT_CONFIG)
  const [animKey, setAnimKey] = useState(0)
  const replay = useCallback(() => setAnimKey(k => k + 1), [])

  const handlePresetSelect = (id) => {
    setConfig(prev => ({ ...prev, preset: id, playback: id === 'stagger' ? 'stagger' : prev.playback }))
    setTimeout(replay, 50)
  }
  const handleConfigChange = (newConfig) => { setConfig(newConfig); setTimeout(replay, 50) }
  const handleReset = () => { setConfig(DEFAULT_CONFIG); setTimeout(replay, 50) }

  const preset = PRESETS.find(p => p.id === config.preset)

  const jsonOutput = JSON.stringify(config, null, 2)
  const jsCode = `InteractionLab.init({
  target: '.your-element',
  preset: '${config.preset}',
  duration: ${config.duration},
  delay: ${config.delay},
  easing: '${config.easing}',
  distance: ${config.distance},
  playCount: ${config.playCount},
  playback: '${config.playback}',${config.playback === 'stagger' ? `\n  stagger: ${config.stagger},` : ''}
  trigger: '${config.trigger}'
})`

  return (
    <div style={{ display: 'flex', height: `calc(100vh - ${layout.headerHeight}px)`, overflow: 'hidden' }}>
      <PresetSidebar activePreset={config.preset} onSelect={handlePresetSelect} darkMode={darkMode} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 24, gap: 16, overflowY: 'auto', minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: c.text, fontFamily: typography.fontDisplay, display: 'flex', alignItems: 'center', gap: 10 }}>
              {preset?.label}
              <span style={{ fontSize: 12, color: c.textMuted, fontWeight: 400 }}>{preset?.labelKo}</span>
            </div>
            <div style={{ fontSize: 11, color: c.textDim, fontFamily: typography.fontMono, marginTop: 2 }}>
              {config.preset} / {config.playback} / {config.trigger}
            </div>
          </div>
          <button onClick={replay} style={{ padding: '8px 20px', borderRadius: 8, border: `1px solid ${c.purple}`, background: c.purpleAlpha(0.15), color: c.text, fontSize: 12, cursor: 'pointer', fontFamily: typography.fontDisplay, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            ▶ Replay
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 300 }}>
          <PreviewPanel config={config} animKey={animKey} darkMode={darkMode} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flexShrink: 0 }}>
          <CodePanel title="JSON Config" code={jsonOutput} language="json" darkMode={darkMode} />
          <CodePanel title="JS Code"     code={jsCode}     language="js"   darkMode={darkMode} />
        </div>
      </div>
      <ControlPanel config={config} onChange={handleConfigChange} onReset={handleReset} darkMode={darkMode} />
    </div>
  )
}