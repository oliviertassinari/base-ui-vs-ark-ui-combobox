import { Combobox } from '@base-ui-components/react/combobox'
import { useState } from 'react'

const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape']

export default function BaseUICombobox() {
  const [value, setValue] = useState([])

  return (
    <Combobox.Root value={value} onValueChange={setValue}>
      <Combobox.Input
        placeholder="Search fruits..."
        style={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '6px 10px',
          width: '200px',
        }}
      />
      <Combobox.Trigger
        style={{
          marginLeft: '4px',
          padding: '6px 10px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        ▼
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup
            style={{
              background: '#fff',
              border: '1px solid #ccc',
              borderRadius: '4px',
              boxShadow: '0 4px 12px rgba(0,0,0,.1)',
              minWidth: '220px',
            }}
          >
            <Combobox.List style={{ listStyle: 'none', margin: 0, padding: '4px 0' }}>
              {fruits.map((fruit) => (
                <Combobox.Item
                  key={fruit}
                  value={fruit}
                  style={{ padding: '6px 12px', cursor: 'pointer' }}
                >
                  <Combobox.ItemIndicator>✓ </Combobox.ItemIndicator>
                  {fruit}
                </Combobox.Item>
              ))}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}
