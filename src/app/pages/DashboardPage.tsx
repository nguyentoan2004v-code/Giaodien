import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { User, MapPin, Package, LogOut, Edit, Trash2, Plus, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { useApp } from '../context/AppContext';
import { mockOrders } from '../data/mockData';
import { toast } from 'sonner';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isLoggedIn, userProfile, updateProfile, addresses, addAddress, deleteAddress, setDefaultAddress, logout } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState(userProfile || {});
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    street: '',
    ward: '',
    district: '',
    city: '',
    isDefault: false,
  });
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/');
      return;
    }
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [isLoggedIn, navigate, searchParams]);

  useEffect(() => {
    if (userProfile) {
      setProfileData(userProfile);
    }
  }, [userProfile]);

  const handleUpdateProfile = () => {
    updateProfile(profileData);
    setEditMode(false);
    toast.success('Profile updated successfully!');
  };

  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.street || !newAddress.city) {
      toast.error('Please fill in all required fields');
      return;
    }
    addAddress(newAddress);
    setNewAddress({
      name: '',
      phone: '',
      street: '',
      ward: '',
      district: '',
      city: '',
      isDefault: false,
    });
    setIsAddingAddress(false);
    toast.success('Address added successfully!');
  };

  const handleDeleteAddress = (id: string) => {
    deleteAddress(id);
    toast.success('Address deleted successfully!');
  };

  const handleSetDefault = (id: string) => {
    setDefaultAddress(id);
    toast.success('Default address updated!');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully!');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-secondary text-secondary-foreground';
      case 'delivering':
        return 'bg-primary text-primary-foreground';
      case 'pending':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'delivering':
        return 'Delivering';
      case 'pending':
        return 'Pending';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const selectedOrderData = mockOrders.find((o) => o.id === selectedOrder);

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold">My Account</h1>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="addresses" className="gap-2">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Addresses</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Orders</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Profile Information</CardTitle>
                  {!editMode ? (
                    <Button onClick={() => setEditMode(true)} variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button onClick={handleUpdateProfile} size="sm">Save</Button>
                      <Button onClick={() => setEditMode(false)} variant="outline" size="sm">
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-full bg-muted overflow-hidden">
                    {profileData.avatar ? (
                      <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        <User className="w-12 h-12 text-primary" />
                      </div>
                    )}
                  </div>
                  {editMode && (
                    <Button variant="outline" size="sm">
                      Upload Photo
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name || ''}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!editMode}
                      className="bg-input-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email || ''}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!editMode}
                      className="bg-input-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={profileData.phone || ''}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!editMode}
                      className="bg-input-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={profileData.gender || ''}
                      onValueChange={(value) => setProfileData({ ...profileData, gender: value as any })}
                      disabled={!editMode}
                    >
                      <SelectTrigger className="bg-input-background">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={profileData.dateOfBirth || ''}
                      onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
                      disabled={!editMode}
                      className="bg-input-background"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Addresses Tab */}
          <TabsContent value="addresses">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Address Book</CardTitle>
                  <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary hover:bg-primary/90">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Address
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Add New Address</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="new-name">Name *</Label>
                          <Input
                            id="new-name"
                            value={newAddress.name}
                            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                            className="bg-input-background"
                          />
                        </div>
                        <div>
                          <Label htmlFor="new-phone">Phone *</Label>
                          <Input
                            id="new-phone"
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                            className="bg-input-background"
                          />
                        </div>
                        <div>
                          <Label htmlFor="new-street">Street *</Label>
                          <Input
                            id="new-street"
                            value={newAddress.street}
                            onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                            className="bg-input-background"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="new-ward">Ward</Label>
                            <Input
                              id="new-ward"
                              value={newAddress.ward}
                              onChange={(e) => setNewAddress({ ...newAddress, ward: e.target.value })}
                              className="bg-input-background"
                            />
                          </div>
                          <div>
                            <Label htmlFor="new-district">District</Label>
                            <Input
                              id="new-district"
                              value={newAddress.district}
                              onChange={(e) => setNewAddress({ ...newAddress, district: e.target.value })}
                              className="bg-input-background"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="new-city">City *</Label>
                          <Input
                            id="new-city"
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            className="bg-input-background"
                          />
                        </div>
                        <Button onClick={handleAddAddress} className="w-full bg-primary hover:bg-primary/90">
                          Add Address
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <Card key={address.id} className="relative">
                      <CardContent className="p-4">
                        {address.isDefault && (
                          <Badge className="absolute top-2 right-2 bg-secondary text-secondary-foreground">
                            <Check className="w-3 h-3 mr-1" />
                            Default
                          </Badge>
                        )}
                        <h4 className="font-semibold mb-2">{address.name}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{address.phone}</p>
                        <p className="text-sm text-muted-foreground">
                          {address.street}
                          {address.ward && `, ${address.ward}`}
                          {address.district && `, ${address.district}`}
                          <br />
                          {address.city}
                        </p>
                        <div className="flex gap-2 mt-4">
                          {!address.isDefault && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSetDefault(address.id)}
                            >
                              Set Default
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteAddress(address.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <Card key={order.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold">Order #{order.id}</h4>
                              <Badge className={getStatusColor(order.status)}>
                                {getStatusText(order.status)}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              Date: {formatDate(order.date)}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Total: <span className="font-semibold text-primary">{formatPrice(order.total)}</span>
                            </p>
                          </div>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order.id)}>
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Order Details - #{selectedOrderData?.id}</DialogTitle>
                              </DialogHeader>
                              {selectedOrderData && (
                                <div className="space-y-6">
                                  <div>
                                    <h4 className="font-semibold mb-2">Order Information</h4>
                                    <div className="text-sm space-y-1">
                                      <p>Order Date: {formatDate(selectedOrderData.date)}</p>
                                      <p>Status: <Badge className={getStatusColor(selectedOrderData.status)}>{getStatusText(selectedOrderData.status)}</Badge></p>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Delivery Address</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {selectedOrderData.address.name} - {selectedOrderData.address.phone}<br />
                                      {selectedOrderData.address.street}, {selectedOrderData.address.ward}, {selectedOrderData.address.district}<br />
                                      {selectedOrderData.address.city}
                                    </p>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-4">Order Items</h4>
                                    <div className="space-y-3">
                                      {selectedOrderData.items.map((item, index) => (
                                        <div key={index} className="flex gap-3 pb-3 border-b border-border last:border-0">
                                          <div className="w-16 h-16 rounded bg-muted overflow-hidden flex-shrink-0">
                                            <img
                                              src={item.product.image}
                                              alt={item.product.name}
                                              className="w-full h-full object-cover"
                                            />
                                          </div>
                                          <div className="flex-1">
                                            <h5 className="font-medium text-sm mb-1">{item.product.name}</h5>
                                            <p className="text-sm text-muted-foreground">
                                              Quantity: {item.quantity}
                                            </p>
                                            <p className="text-sm font-semibold text-primary">
                                              {formatPrice(item.price)}
                                            </p>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="border-t border-border pt-4">
                                    <div className="flex justify-between text-lg font-bold">
                                      <span>Total Amount</span>
                                      <span className="text-primary">{formatPrice(selectedOrderData.total)}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
