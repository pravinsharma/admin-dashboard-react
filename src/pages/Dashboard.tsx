import { 
  Users, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/Table';

const stats = [
  { 
    title: 'Total Revenue', 
    value: '$45,231.89', 
    change: '+20.1%', 
    trend: 'up', 
    icon: DollarSign 
  },
  { 
    title: 'Subscriptions', 
    value: '+2,350', 
    change: '+180.1%', 
    trend: 'up', 
    icon: Users 
  },
  { 
    title: 'Sales', 
    value: '+12,234', 
    change: '+19%', 
    trend: 'up', 
    icon: ShoppingCart 
  },
  { 
    title: 'Active Now', 
    value: '+573', 
    change: '+201', 
    trend: 'up', 
    icon: TrendingUp 
  },
];

const resentSales = [
  { id: '1', customer: 'Liam Johnson', email: 'liam@example.com', amount: '$250.00', status: 'Approved' },
  { id: '2', customer: 'Olivia Smith', email: 'olivia@example.com', amount: '$150.00', status: 'Pending' },
  { id: '3', customer: 'Noah Williams', email: 'noah@example.com', amount: '$350.00', status: 'Approved' },
  { id: '4', customer: 'Emma Brown', email: 'emma@example.com', amount: '$450.00', status: 'Declined' },
  { id: '5', customer: 'Sophia Jones', email: 'sophia@example.com', amount: '$550.00', status: 'Approved' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center space-x-2">
          <Button>Download Report</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                  {stat.change}
                </span>{' '}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Sales performance this year.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center border-t">
             <p className="text-muted-foreground">Chart integration (Phase 4) will go here.</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>
              You made 265 sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                  <TableRow>
                     <TableHead>Customer</TableHead>
                     <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                   {resentSales.map((sale) => (
                      <TableRow key={sale.id}>
                         <TableCell>
                            <div className="font-medium">{sale.customer}</div>
                            <div className="text-xs text-muted-foreground">{sale.email}</div>
                         </TableCell>
                         <TableCell className="text-right">{sale.amount}</TableCell>
                      </TableRow>
                   ))}
                </TableBody>
             </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
