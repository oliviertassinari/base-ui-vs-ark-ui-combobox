import { Combobox, createListCollection } from '@ark-ui/react/combobox'
import { useMemo, useState } from 'react'

const ALL_FRUITS = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape']

export default function ArkUICombobox() {
  const [inputValue, setInputValue] = useState('')

  const collection = useMemo(() => {
    const items = inputValue
      ? ALL_FRUITS.filter((f) => f.toLowerCase().includes(inputValue.toLowerCase()))
      : ALL_FRUITS
    return createListCollection({ items })
  }, [inputValue])

  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={({ inputValue }) => setInputValue(inputValue)}
    >
      <Combobox.Control>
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
      </Combobox.Control>
      <Combobox.Positioner>
        <Combobox.Content
          style={{
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxShadow: '0 4px 12px rgba(0,0,0,.1)',
            minWidth: '220px',
          }}
        >
          <Combobox.List style={{ listStyle: 'none', margin: 0, padding: '4px 0' }}>
            {collection.items.map((fruit) => (
              <Combobox.Item
                key={fruit}
                item={fruit}
                style={{ padding: '6px 12px', cursor: 'pointer' }}
              >
                <Combobox.ItemText>{fruit}</Combobox.ItemText>
                <Combobox.ItemIndicator>✓</Combobox.ItemIndicator>
              </Combobox.Item>
            ))}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Positioner>
    </Combobox.Root>
  )
}
