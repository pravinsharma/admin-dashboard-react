import { 
  Users, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
  Layout,
  Check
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

import { useTranslation } from 'react-i18next';
import { DashboardOverview } from '../components/DashboardOverview';
import { useAppStore } from '../store/useAppStore';
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableItem } from '../components/SortableItem';

export default function Dashboard() {
  const { t } = useTranslation();
  const { 
    dashboardLayout, 
    setDashboardLayout, 
    isEditMode, 
    setIsEditMode 
  } = useAppStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const resentSales = [
    { id: '1', customer: 'Liam Johnson', email: 'liam@example.com', amount: '$250.00', status: 'Approved' },
    { id: '2', customer: 'Olivia Smith', email: 'olivia@example.com', amount: '$150.00', status: 'Pending' },
    { id: '3', customer: 'Noah Williams', email: 'noah@example.com', amount: '$350.00', status: 'Approved' },
    { id: '4', customer: 'Emma Brown', email: 'emma@example.com', amount: '$450.00', status: 'Declined' },
    { id: '5', customer: 'Sophia Jones', email: 'sophia@example.com', amount: '$550.00', status: 'Approved' },
  ];

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = dashboardLayout.indexOf(active.id as string);
      const newIndex = dashboardLayout.indexOf(over.id as string);
      setDashboardLayout(arrayMove(dashboardLayout, oldIndex, newIndex));
    }
  };

  const renderWidget = (id: string) => {
    switch (id) {
      case 'revenue':
        return (
          <Card key="revenue">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('dashboard.total_revenue')}</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+20.1%</span> from last month
              </p>
            </CardContent>
          </Card>
        );
      case 'users':
        return (
          <Card key="users">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('common.users')}</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+2,350</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+180.1%</span> from last month
              </p>
            </CardContent>
          </Card>
        );
      case 'sales':
        return (
          <Card key="sales">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sales</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+12,234</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+19%</span> from last month
              </p>
            </CardContent>
          </Card>
        );
      case 'active':
        return (
          <Card key="active">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Now</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+573</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+201</span> from last month
              </p>
            </CardContent>
          </Card>
        );
      case 'overview':
        return (
          <Card key="overview" className="lg:col-span-4">
            <CardHeader>
              <CardTitle>{t('dashboard.overview')}</CardTitle>
              <CardDescription>Sales performance this year.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px]">
              <DashboardOverview />
            </CardContent>
          </Card>
        );
      case 'recent_sales':
        return (
          <Card key="recent_sales" className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
              <CardDescription>You made 265 sales this month.</CardDescription>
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
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">{t('common.dashboard')}</h2>
        <div className="flex items-center space-x-2">
          <Button 
            variant={isEditMode ? "default" : "outline"} 
            onClick={() => setIsEditMode(!isEditMode)}
            className="gap-2"
          >
            {isEditMode ? <Check size={16} /> : <Layout size={16} />}
            {isEditMode ? "Save Layout" : "Customize Dashboard"}
          </Button>
          {!isEditMode && <Button>Download Report</Button>}
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={dashboardLayout}
          strategy={rectSortingStrategy}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 auto-rows-min">
            {dashboardLayout.map((id) => (
              <SortableItem key={id} id={id}>
                {renderWidget(id)}
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
