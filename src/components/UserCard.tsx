import React from 'react';
import './UserCard.css';

export interface UserCardProps {
  name: string;
  role: string;
  status: 'active' | 'inactive';
  avatarUrl: string;
  layout?: 'compact' | 'full';
}

const UserCard: React.FC<UserCardProps> = ({
  name,
  role,
  status,
  avatarUrl,
  layout = 'full',
}) => {
  const isCompact = layout === 'compact';

  return (
    <div className={`user-card user-card--${layout}`}>
      <img
        src={avatarUrl}
        alt={name}
        className="user-card__avatar"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            'https://via.placeholder.com/64?text=User';
        }}
      />
      <div className="user-card__content">
        <h3 className="user-card__name">{name}</h3>
        {!isCompact && <p className="user-card__role">{role}</p>}
        <span className={`user-card__status user-card__status--${status}`}>
          {status}
        </span>
      </div>
    </div>
  );
};

export default UserCard;
