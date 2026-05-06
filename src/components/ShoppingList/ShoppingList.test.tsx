import { ShoppingList } from './ShoppingList';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('ShoppingList Component', () => {
  it('renders without crashing', () => {
    render(<ShoppingList />);
    const root = screen.getByTestId('shopping-list');
    expect(root).toBeInTheDocument();
  });

  it('renders empty message', async () => {
    render(<ShoppingList />);

    expect(
      screen.getByText('No items yet. Add something!'),
    ).toBeInTheDocument();
  });

  it('removes empty message after adding an item', async () => {
    render(<ShoppingList />);
    const input = screen.getByPlaceholderText('Add item');
    const addBtn = screen.getByText('Add');

    await userEvent.type(input, 'Test item');
    await userEvent.click(addBtn);
    expect(
      screen.queryByText('No items yet. Add something!'),
    ).not.toBeInTheDocument();
  });

  it('can add an item', async () => {
    render(<ShoppingList />);
    const input = screen.getByPlaceholderText('Add item');
    const addBtn = screen.getByText('Add');

    await userEvent.type(input, 'Test item');
    await userEvent.click(addBtn);

    expect(screen.getByText('Test item')).toBeInTheDocument();
  });

  it('can delete an item', async () => {
    render(<ShoppingList />);
    const input = screen.getByPlaceholderText('Add item');
    const addBtn = screen.getByText('Add');

    await userEvent.type(input, 'Test item for Deleting');
    await userEvent.click(addBtn);

    const deleteBtn = screen.getByText('Delete');
    await userEvent.click(deleteBtn);

    expect(
      screen.queryByText('Test item for Deleting'),
    ).not.toBeInTheDocument();
  });

  it('does not add empty item', async () => {
    render(<ShoppingList />);
    const addBtn = screen.getByText('Add');
    await userEvent.click(addBtn);
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems.length).toBe(0);
  });

  it('can clear all items', async () => {
    render(<ShoppingList />);
    const input = screen.getByPlaceholderText('Add item');
    const addBtn = screen.getByText('Add');
    await userEvent.type(input, 'Test item for clear 1');
    await userEvent.click(addBtn);
    await userEvent.type(input, 'Test item for clear 2');
    await userEvent.click(addBtn);
    await userEvent.type(input, 'Test item for clear 3');
    await userEvent.click(addBtn);

    const clearBtn = screen.getByText('Clear all');
    await userEvent.click(clearBtn);
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems.length).toBe(0);
  });

  it('clears input after adding an item', async () => {
    render(<ShoppingList />);
    const input = screen.getByPlaceholderText('Add item');
    const addBtn = screen.getByText('Add');
    await userEvent.type(input, 'Test item');
    await userEvent.click(addBtn);

    expect(input).toHaveValue('');
  });
});
