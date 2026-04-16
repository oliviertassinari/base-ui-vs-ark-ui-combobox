import NativeCombobox from './NativeCombobox.jsx'
import BaseUICombobox from './BaseUICombobox.jsx'
import ArkUICombobox from './ArkUICombobox.jsx'

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Base UI vs Ark UI Combobox</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Bundle size benchmark — run <code>npm run build</code> to analyze.
      </p>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Native React (baseline)</h2>
        <NativeCombobox />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Base UI Combobox</h2>
        <BaseUICombobox />
      </section>

      <section>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Ark UI Combobox</h2>
        <ArkUICombobox />
      </section>
    </div>
  )
}
