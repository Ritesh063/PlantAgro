import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Plus, TrendingUp, DollarSign, ShoppingBag, Settings, Upload, Trash2 } from "lucide-react";

const mockProducts = [
  { id: "1", name: "Monstera Deliciosa", price: 45.00, stock: 12, sales: 34 },
  { id: "2", name: "Golden Pothos", price: 28.00, stock: 25, sales: 56 },
  { id: "3", name: "Snake Plant", price: 35.00, stock: 8, sales: 28 },
];

const Seller = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Seller Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your products and track your sales
              </p>
            </div>
            <Button className="gap-2" onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-sage-light">
                    <Package className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-foreground">12</p>
                    <p className="text-sm text-muted-foreground">Total Products</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-terracotta-light">
                    <ShoppingBag className="w-6 h-6 text-terracotta" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-foreground">118</p>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-sage-light">
                    <DollarSign className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-foreground">$4,250</p>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-accent">
                    <TrendingUp className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold text-foreground">+24%</p>
                    <p className="text-sm text-muted-foreground">Growth</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Add Product Form */}
          {showAddForm && (
            <Card className="mb-8 animate-fade-up">
              <CardHeader>
                <CardTitle>Add New Product</CardTitle>
                <CardDescription>Fill in the details to list a new plant</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-name">Product Name</Label>
                      <Input id="product-name" placeholder="e.g., Monstera Deliciosa" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-price">Price ($)</Label>
                      <Input id="product-price" type="number" placeholder="45.00" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-stock">Stock Quantity</Label>
                      <Input id="product-stock" type="number" placeholder="10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="product-category">Category</Label>
                      <Input id="product-category" placeholder="Tropical" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-description">Description</Label>
                      <Textarea 
                        id="product-description" 
                        placeholder="Describe your plant..." 
                        className="min-h-[120px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Product Image</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex gap-3 justify-end">
                    <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add Product</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Products Table */}
          <Tabs defaultValue="products" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="products" className="gap-2">
                <Package className="w-4 h-4" />
                Products
              </TabsTrigger>
              <TabsTrigger value="orders" className="gap-2">
                <ShoppingBag className="w-4 h-4" />
                Orders
              </TabsTrigger>
              <TabsTrigger value="settings" className="gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-4 font-medium text-muted-foreground">Product</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Price</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Stock</th>
                          <th className="text-left p-4 font-medium text-muted-foreground">Sales</th>
                          <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {mockProducts.map((product) => (
                          <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                            <td className="p-4 font-medium text-foreground">{product.name}</td>
                            <td className="p-4 text-muted-foreground">${product.price.toFixed(2)}</td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs ${product.stock < 10 ? 'bg-destructive/10 text-destructive' : 'bg-sage-light text-sage'}`}>
                                {product.stock} in stock
                              </span>
                            </td>
                            <td className="p-4 text-muted-foreground">{product.sales} sold</td>
                            <td className="p-4 text-right">
                              <div className="flex gap-2 justify-end">
                                <Button variant="ghost" size="sm">Edit</Button>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders">
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">No orders yet</h3>
                  <p className="text-muted-foreground">Orders will appear here once customers start buying</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Store Settings</CardTitle>
                  <CardDescription>Manage your seller profile and preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="store-name">Store Name</Label>
                    <Input id="store-name" defaultValue="Green Thumb Nursery" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="store-bio">Store Description</Label>
                    <Textarea id="store-bio" defaultValue="We specialize in rare tropical plants..." />
                  </div>
                  <Button>Save Changes</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Seller;
