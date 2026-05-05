import { useState } from 'react';
import css from './ShoppingList.module.css';

export const ShoppingList = () => {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState<string>('');

  const addItem = () => {
    if (input.trim()) {
      setItems([...items, input.trim()]);
    }
    setInput('');
  };

  const deleteItem = (index: number) => {
    setItems(items.filter((_, idx) => idx !== index));
  };

  const clearAll = () => {
    setItems([]);
  };

  return (
    <div data-testId="shopping-list" className={css.container}>
      <h1 className={css.title}>Shopping list</h1>
      <div className={css.inputGroup}>
        <input
          placeholder="Add item"
          value={input}
          onChange={e => setInput(e.target.value)}
          className={css.input}
        />
        <button onClick={addItem} className={css.addButton}>
          Add
        </button>
      </div>
      <button onClick={clearAll} className={css.clearButton}>
        Clear all
      </button>

      {items.length === 0 ? (
        <p className={css.emptyMessage}>No items yet. Add something!</p>
      ) : (
        <ul className={css.list}>
          {items.map((item, index) => (
            <li key={`${item.slice(0, 10)}-${index}`} className={css.listItem}>
              <p className={css.itemText}>{item}</p>
              <button
                onClick={() => deleteItem(index)}
                className={css.deleteButton}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
