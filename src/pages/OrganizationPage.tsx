import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const OrganizationPage = () => {
  return (
    <TrufflPageLayout title="Organization" description="Manage your organization details and settings.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/5 p-6 rounded-xl border border-white/5">
           <h3 className="text-lg font-medium text-white mb-4">Company Details</h3>
           <div className="space-y-4">
              <div>
                 <label className="block text-xs font-medium text-truffl-text-dim mb-1">Company Name</label>
                 <div className="text-white">Truffl Air Quality Inc.</div>
              </div>
              <div>
                 <label className="block text-xs font-medium text-truffl-text-dim mb-1">Address</label>
                 <div className="text-white">123 Clean Air Blvd, Tech City</div>
              </div>
           </div>
        </div>
      </div>
    </TrufflPageLayout>
  );
};
