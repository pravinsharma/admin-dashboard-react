import { useState } from 'react';
import { 
  Plus, 
  Package as PackageIcon,
  Tag,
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

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: string;
}

const initialProducts: Product[] = [
  { id: '1', name: 'MacBook Pro M3', category: 'Laptops', price: '$2,499.00', stock: 12, status: 'In Stock' },
  { id: '2', name: 'iPhone 15 Pro', category: 'Phones', price: '$999.00', stock: 45, status: 'In Stock' },
  { id: '3', name: 'iPad Air', category: 'Tablets', price: '$599.00', stock: 3, status: 'Low Stock' },
  { id: '4', name: 'AirPods Pro 2', category: 'Audio', price: '$249.00', stock: 0, status: 'Out of Stock' },
  { id: '5', name: 'Apple Watch Series 9', category: 'Wearables', price: '$399.00', stock: 28, status: 'In Stock' },
  { id: '6', name: 'iMac 24"', category: 'Desktops', price: '$1,299.00', stock: 8, status: 'Low Stock' },
  { id: '7', name: 'Magic Mouse', category: 'Accessories', price: '$79.00', stock: 154, status: 'In Stock' },
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success('Product deleted successfully');
  };

  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Product" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-secondary flex items-center justify-center text-secondary-foreground">
            <PackageIcon size={16} />
          </div>
          <div className="font-medium">{row.getValue('name')}</div>
        </div>
      )
    },
    {
      accessorKey: 'category',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Category" />
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5 capitalize">
          <Tag className="h-3.5 w-3.5 text-muted-foreground" />
          {row.getValue('category')}
        </div>
      )
    },
    {
      accessorKey: 'price',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Price" />
      ),
    },
    {
      accessorKey: 'stock',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Stock" />
      ),
      cell: ({ row }) => {
        const stock = row.getValue('stock') as number;
        const status = row.original.status;
        return (
          <div className="flex flex-col gap-1">
            <span className="text-sm">{stock} units</span>
            <Badge variant={
              stock > 10 ? 'default' : 
              stock > 0 ? 'secondary' : 'destructive'
            }>
              {status}
            </Badge>
          </div>
        );
      }
    },
    {
      id: 'actions',
      header: () => <div className="text-right">Actions</div>,
      cell: ({ row }) => {
        const product = row.original;
        return (
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="icon" onClick={() => toast.info('Edit Clicked')}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-destructive hover:bg-destructive/10" 
              onClick={() => handleDelete(product.id)}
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
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground">Manage your inventory and product listings.</p>
        </div>
        <Button onClick={() => toast.info('Add Product feature coming soon')}>
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <DataTable 
            columns={columns} 
            data={products} 
            searchKey="name"
            searchPlaceholder="Search products by name..."
            onExport={(data) => exportToCSV(data, 'products-list')}
          />
        </CardContent>
      </Card>
    </div>
  );
}
