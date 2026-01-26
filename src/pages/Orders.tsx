import { useState } from 'react';
import { 
  Search,
  Calendar,
  User,
  Eye,
  Filter
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/Table';
import { toast } from 'sonner';

const initialOrders = [
  { id: 'ORD-001', customer: 'Liam Johnson', date: '2024-03-20', total: '$250.00', status: 'Delivered', items: 3 },
  { id: 'ORD-002', customer: 'Olivia Smith', date: '2024-03-21', total: '$150.00', status: 'Pending', items: 1 },
  { id: 'ORD-003', customer: 'Noah Williams', date: '2024-03-21', total: '$350.00', status: 'Shipped', items: 2 },
  { id: 'ORD-004', customer: 'Emma Brown', date: '2024-03-22', total: '$450.00', status: 'Delivered', items: 5 },
  { id: 'ORD-005', customer: 'Sophia Jones', date: '2024-03-22', total: '$550.00', status: 'Processing', items: 4 },
  { id: 'ORD-006', customer: 'James Miller', date: '2024-03-23', total: '$120.00', status: 'Cancelled', items: 1 },
];

export default function Orders() {
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter(order => 
    order.customer.toLowerCase().includes(search.toLowerCase()) ||
    order.id.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'default';
      case 'shipped': return 'secondary';
      case 'processing': return 'outline';
      case 'pending': return 'secondary';
      case 'cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
          <p className="text-muted-foreground">Track and manage customer orders and history.</p>
        </div>
        <Button variant="outline" onClick={() => toast.info('Export started...')}>
           <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <User size={14} className="text-muted-foreground" />
                       {order.customer}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <Calendar size={14} className="text-muted-foreground" />
                       {order.date}
                    </div>
                  </TableCell>
                  <TableCell>{order.items} items</TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                     <Button variant="ghost" size="icon" onClick={() => toast.info(`Viewing ${order.id}`)}>
                        <Eye className="h-4 w-4" />
                     </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
