import { Link } from 'react-router-dom';
import { Card, Avatar, Badge, RoleBadge } from '../common';
import { UserProfile } from '../../types';
import { truncateText } from '../../utils/helpers';

interface UserCardProps {
  user: UserProfile;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Link to={`/profile/${user.uid}`}>
      <Card hover className="h-full">
        <div className="flex flex-col items-center text-center">
          <Avatar src={user.photoURL} name={user.displayName} size="lg" />

          <h3 className="mt-4 font-semibold text-gray-900">
            {user.displayName || 'Anonymous'}
          </h3>

          <RoleBadge role={user.role} className="mt-2" />

          {user.location && (
            <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {user.location}
            </p>
          )}

          {user.bio && (
            <p className="mt-3 text-sm text-gray-600">
              {truncateText(user.bio, 100)}
            </p>
          )}

          {user.skills && user.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-1">
              {user.skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="default" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {user.skills.length > 3 && (
                <Badge variant="default" className="text-xs">
                  +{user.skills.length - 3}
                </Badge>
              )}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
