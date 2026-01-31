import { TrufflPageLayout } from '../components/layout/TrufflPageLayout';

export const UserPage = () => {
  const users = [
    { name: 'Nixtio', role: 'Admin', status: 'Active' },
    { name: 'Sarah Smith', role: 'Manager', status: 'Active' },
    { name: 'John Doe', role: 'Viewer', status: 'Inactive' },
  ];

  return (
    <TrufflPageLayout title="User Management" description="Manage users and their permissions within your organization.">
      <div className="overflow-hidden bg-white/5 rounded-xl border border-white/5">
        <table className="min-w-full text-left text-sm whitespace-nowrap">
          <thead className="uppercase tracking-wider border-b border-white/5 bg-white/5">
            <tr>
              <th scope="col" className="px-6 py-4 text-truffl-text-dim font-bold">Name</th>
              <th scope="col" className="px-6 py-4 text-truffl-text-dim font-bold">Role</th>
              <th scope="col" className="px-6 py-4 text-truffl-text-dim font-bold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.name} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                <td className="px-6 py-4 text-truffl-text-dim">{user.role}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-truffl-green/10 text-truffl-green' : 'bg-red-500/10 text-red-500'}`}>
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TrufflPageLayout>
  );
};
