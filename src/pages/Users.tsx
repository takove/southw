import React, { useMemo, useState } from 'react';
import UserCard from '../components/UserCard';
import { useUsers } from '../hooks/useUsers';
import './Users.css';

const Users: React.FC = () => {
  const { users, loading, error } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [layout, setLayout] = useState<'compact' | 'full'>('full');

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  if (loading) {
    return (
      <div className="users-page">
        <div className="users-loading">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-page">
        <div className="users-error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Users Directory</h1>
        <p className="users-subtitle">
          Total: {filteredUsers.length} of {users.length}
        </p>
      </div>

      <div className="users-controls">
        <div className="users-search">
          <input
            type="text"
            placeholder="Filter by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="users-search__input"
            data-testid="filter-input"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="users-search__clear"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="users-layout-toggle">
          <button
            onClick={() => setLayout('full')}
            className={`layout-btn ${layout === 'full' ? 'active' : ''}`}
            title="Full layout"
          >
            List
          </button>
          <button
            onClick={() => setLayout('compact')}
            className={`layout-btn ${layout === 'compact' ? 'active' : ''}`}
            title="Compact layout"
          >
            Grid
          </button>
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="users-empty">
          <p>No users found matching "{searchTerm}"</p>
        </div>
      ) : (
        <div className={`users-grid users-grid--${layout}`}>
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              role={user.email}
              status={user.id % 2 === 0 ? 'active' : 'inactive'}
              avatarUrl={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
              layout={layout}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Users;
