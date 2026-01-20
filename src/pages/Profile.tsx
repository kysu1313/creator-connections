import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Card, Button, Avatar, Badge, RoleBadge } from '../components/common';
import { useAuth } from '../hooks/useAuth';
import { useUserProfile } from '../hooks/useFirestore';
import { normalizeUrl } from '../utils/helpers';

export function Profile() {
  const { uid } = useParams<{ uid: string }>();
  const { user, profile: authProfile } = useAuth();

  const isOwnProfile = !uid || uid === user?.uid;
  const targetUid = uid || user?.uid;

  const { profile, loading, error, fetchProfile } = useUserProfile(
    isOwnProfile ? undefined : targetUid
  );

  const displayProfile = isOwnProfile ? authProfile : profile;

  useEffect(() => {
    if (!isOwnProfile && targetUid) {
      fetchProfile();
    }
  }, [isOwnProfile, targetUid, fetchProfile]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || (!loading && !displayProfile)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Card className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Profile Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The profile you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/discover">
            <Button>Browse Profiles</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Card>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <Avatar
              src={displayProfile?.photoURL}
              name={displayProfile?.displayName}
              size="xl"
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {displayProfile?.displayName || 'Anonymous'}
                  </h1>
                  <RoleBadge role={displayProfile?.role} />
                </div>

                {displayProfile?.location && (
                  <p className="text-gray-500 flex items-center gap-1">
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
                    {displayProfile.location}
                  </p>
                )}
              </div>

              {isOwnProfile && (
                <Link to="/profile/edit">
                  <Button variant="outline">Edit Profile</Button>
                </Link>
              )}
            </div>

            {displayProfile?.bio && (
              <p className="mt-4 text-gray-700">{displayProfile.bio}</p>
            )}

            {!displayProfile?.bio && isOwnProfile && (
              <p className="mt-4 text-gray-400 italic">
                Add a bio to tell others about yourself.
              </p>
            )}
          </div>
        </div>

        <hr className="my-6 border-gray-100" />

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-semibold text-gray-900 mb-3">Skills</h2>
            {displayProfile?.skills && displayProfile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {displayProfile.skills.map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No skills added yet</p>
            )}
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 mb-3">Interests</h2>
            {displayProfile?.interests && displayProfile.interests.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {displayProfile.interests.map((interest) => (
                  <Badge key={interest} variant="default">
                    {interest}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No interests added yet</p>
            )}
          </div>
        </div>

        {(displayProfile?.socialLinks?.linkedin ||
          displayProfile?.socialLinks?.twitter ||
          displayProfile?.socialLinks?.website) && (
          <>
            <hr className="my-6 border-gray-100" />

            <div>
              <h2 className="font-semibold text-gray-900 mb-3">Social Links</h2>
              <div className="flex flex-wrap gap-4">
                {displayProfile.socialLinks.linkedin && (
                  <a
                    href={normalizeUrl(displayProfile.socialLinks.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                )}
                {displayProfile.socialLinks.twitter && (
                  <a
                    href={normalizeUrl(displayProfile.socialLinks.twitter)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                    Twitter
                  </a>
                )}
                {displayProfile.socialLinks.website && (
                  <a
                    href={normalizeUrl(displayProfile.socialLinks.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                    Website
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
