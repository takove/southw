import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import Users from '../pages/Users';

const mockFetch = vi.fn();
globalThis.fetch = mockFetch as any;

describe('Users Page - Filter Functionality', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          id: 1,
          name: 'Leanne Graham',
          email: 'Sincere@april.biz',
          phone: '1-770-736-8031',
          username: 'Bret',
        },
        {
          id: 2,
          name: 'Erwin Howell',
          email: 'Shanna@melissa.tv',
          phone: '010-692-6593',
          username: 'Antonette',
        },
        {
          id: 3,
          name: 'Clementine Bauch',
          email: 'Nathan@yesenia.net',
          phone: '1-463-123-4447',
          username: 'Samantha',
        },
      ],
    });
  });

  it('should display all users initially', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    expect(screen.getByText('Erwin Howell')).toBeInTheDocument();
    expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
  });

  it('should filter users by name as the user types', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const filterInput = screen.getByTestId('filter-input');

    fireEvent.change(filterInput, { target: { value: 'Leanne' } });

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    expect(screen.queryByText('Erwin Howell')).not.toBeInTheDocument();
    expect(screen.queryByText('Clementine Bauch')).not.toBeInTheDocument();
  });

  it('should update results count when filtering', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const filterInput = screen.getByTestId('filter-input');

    expect(screen.getByText(/Total: 3 of 3/)).toBeInTheDocument();

    fireEvent.change(filterInput, { target: { value: 'Erwin' } });

    await waitFor(() => {
      expect(screen.getByText(/Total: 1 of 3/)).toBeInTheDocument();
    });
  });

  it('should show no users message when filter returns no results', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const filterInput = screen.getByTestId('filter-input');

    fireEvent.change(filterInput, { target: { value: 'NonexistentUser' } });

    await waitFor(() => {
      expect(
        screen.getByText(/No users found matching "NonexistentUser"/)
      ).toBeInTheDocument();
    });
  });

  it('should clear filter when clear button is clicked', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const filterInput = screen.getByTestId('filter-input');

    fireEvent.change(filterInput, { target: { value: 'Leanne' } });

    await waitFor(() => {
      expect(screen.queryByText('Erwin Howell')).not.toBeInTheDocument();
    });

    const clearButton = screen.getByRole('button', { name: /Clear search/i });
    fireEvent.click(clearButton);

    await waitFor(() => {
      expect(screen.getByText('Erwin Howell')).toBeInTheDocument();
      expect(screen.getByText('Clementine Bauch')).toBeInTheDocument();
    });
  });

  it('should be case-insensitive when filtering', async () => {
    render(<Users />);

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    const filterInput = screen.getByTestId('filter-input');

    fireEvent.change(filterInput, { target: { value: 'leanne' } });

    await waitFor(() => {
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });

    expect(screen.queryByText('Erwin Howell')).not.toBeInTheDocument();
  });
});
