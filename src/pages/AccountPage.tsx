import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const AccountPage = () => {
  return (
    <TrufflPageLayout title="Account Settings" description="Manage your personal account settings and preferences.">
      <div className="space-y-6">
        <div className="bg-white/5 p-6 rounded-xl border border-white/5">
           <h3 className="text-lg font-medium text-white mb-2">Profile Information</h3>
           <p className="text-sm text-truffl-text-dim">Update your account's profile information and email address.</p>
        </div>
        <div className="bg-white/5 p-6 rounded-xl border border-white/5">
           <h3 className="text-lg font-medium text-white mb-2">Password</h3>
           <p className="text-sm text-truffl-text-dim">Ensure your account is using a long, random password to stay secure.</p>
        </div>
      </div>
    </TrufflPageLayout>
  );
};
