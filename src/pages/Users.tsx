import { useState } from 'react';
import { 
  UserPlus, 
  Shield,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { toast } from 'sonner';
import { DataTable, DataTableColumnHeader } from '../components/ui/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { exportToCSV } from '../utils/export';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

const initialUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: '5', name: 'Charlie Davis', email: 'charlie@example.com', role: 'User', status: 'Active' },
  { id: '6', name: 'Diana Prince', email: 'diana@example.com', role: 'User', status: 'Active' },
  { id: '7', name: 'Edward Norton', email: 'edward@example.com', role: 'User', status: 'Inactive' },
  { id: '8', name: 'Fiona Apple', email: 'fiona@example.com', role: 'User', status: 'Active' },
  { id: '9', name: 'George Clooney', email: 'george@example.com', role: 'User', status: 'Active' },
  { id: '10', name: 'Hannah Montana', email: 'hannah@example.com', role: 'User', status: 'Active' },
  { id: '11', name: 'Ian Wright', email: 'ian@example.com', role: 'User', status: 'Active' },
];

export default function Users() {
  const [users, setUsers] = useState(initialUsers);

  const handleDelete = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    toast.success('User deleted successfully');
  };

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="User" />
      ),
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs text-nowrap">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground">{user.email}</div>
            </div>
          </div>
        );
      }
    },
    {
      accessorKey: 'role',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Role" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 capitalize">
          <Shield className="h-3.5 w-3.5 text-muted-foreground" />
          {row.getValue('role')}
        </div>
      )
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        const status = row.getValue('status') as string;
        return (
          <Badge variant={status === 'Active' ? 'default' : 'secondary'}>
            {status}
          </Badge>
        );
      }
    },
    {
      id: 'actions',
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="icon" onClick={() => toast.info('Edit Clicked')}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-destructive hover:bg-destructive/10" 
              onClick={() => handleDelete(user.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        );
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Users</h2>
          <p className="text-muted-foreground">Manage your team and their permissions.</p>
        </div>
        <Button onClick={() => toast.info('Add User feature coming soon')}>
          <UserPlus className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable 
            columns={columns} 
            data={users} 
            searchKey="name"
            searchPlaceholder="Search users by name..."
            onExport={(data) => exportToCSV(data, 'users-list')}
          />
        </CardContent>
      </Card>
    </div>
  );
}
