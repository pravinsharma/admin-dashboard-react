import { useState } from 'react';
import { 
  Plus, 
  Search,
  Package as PackageIcon,
  Tag,
  Edit,
  Trash2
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

const initialProducts = [
  { id: '1', name: 'MacBook Pro M3', category: 'Laptops', price: '$2,499.00', stock: 12, status: 'In Stock' },
  { id: '2', name: 'iPhone 15 Pro', category: 'Phones', price: '$999.00', stock: 45, status: 'In Stock' },
  { id: '3', name: 'iPad Air', category: 'Tablets', price: '$599.00', stock: 3, status: 'Low Stock' },
  { id: '4', name: 'AirPods Pro 2', category: 'Audio', price: '$249.00', stock: 0, status: 'Out of Stock' },
  { id: '5', name: 'Apple Watch Series 9', category: 'Wearables', price: '$399.00', stock: 28, status: 'In Stock' },
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success('Product deleted successfully');
  };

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
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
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
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded bg-secondary flex items-center justify-center text-secondary-foreground">
                        <PackageIcon size={16} />
                      </div>
                      <div className="font-medium">{product.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 capitalize">
                      <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                      {product.category}
                    </div>
                  </TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm">{product.stock} units</span>
                      <Badge variant={
                        product.stock > 10 ? 'default' : 
                        product.stock > 0 ? 'secondary' : 'destructive'
                      }>
                        {product.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                     <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => toast.info('Edit Clicked')}>
                           <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(product.id)}>
                           <Trash2 className="h-4 w-4" />
                        </Button>
                     </div>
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
