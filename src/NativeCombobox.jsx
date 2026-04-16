import { useState, useRef, useEffect, useId } from 'react'

const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape']

export default function NativeCombobox() {
  const [inputValue, setInputValue] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const id = useId()

  const filtered = fruits.filter((f) =>
    f.toLowerCase().includes(inputValue.toLowerCase()),
  )

  function selectItem(item) {
    setInputValue(item)
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  function handleKeyDown(e) {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        setOpen(true)
        setActiveIndex(0)
        e.preventDefault()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
      e.preventDefault()
    } else if (e.key === 'ArrowUp') {
      setActiveIndex((i) => Math.max(i - 1, 0))
      e.preventDefault()
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      selectItem(filtered[activeIndex])
      e.preventDefault()
    } else if (e.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
    }
  }

  useEffect(() => {
    if (!open) return
    function onPointerDown(e) {
      if (!listRef.current?.contains(e.target) && e.target !== inputRef.current) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={activeIndex >= 0 ? `${id}-item-${activeIndex}` : undefined}
        aria-autocomplete="list"
        value={inputValue}
        placeholder="Search fruits..."
        onChange={(e) => {
          setInputValue(e.target.value)
          setOpen(true)
          setActiveIndex(-1)
        }}
        onKeyDown={handleKeyDown}
        onFocus={() => setOpen(true)}
        style={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '6px 10px',
          width: '200px',
        }}
      />
      <button
        tabIndex={-1}
        aria-label="Toggle"
        onClick={() => { setOpen((v) => !v); inputRef.current?.focus() }}
        style={{
          marginLeft: '4px',
          padding: '6px 10px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        ▼
      </button>
      {open && filtered.length > 0 && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            margin: '4px 0 0',
            padding: '4px 0',
            listStyle: 'none',
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxShadow: '0 4px 12px rgba(0,0,0,.1)',
            minWidth: '220px',
            zIndex: 10,
          }}
        >
          {filtered.map((fruit, i) => (
            <li
              key={fruit}
              id={`${id}-item-${i}`}
              role="option"
              aria-selected={inputValue === fruit}
              onPointerDown={(e) => { e.preventDefault(); selectItem(fruit) }}
              style={{
                padding: '6px 12px',
                cursor: 'pointer',
                background: i === activeIndex ? '#f0f0f0' : undefined,
              }}
            >
              {inputValue === fruit && '✓ '}
              {fruit}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
