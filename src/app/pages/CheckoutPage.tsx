import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Trash2, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, cartTotal, isLoggedIn, addresses, login } = useApp();
  
  const [guestInfo, setGuestInfo] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ''
  );
  const [orderNotes, setOrderNotes] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const handlePlaceOrder = () => {
    if (isLoggedIn && !selectedAddressId) {
      toast.error('Please select a delivery address');
      return;
    }

    if (!isLoggedIn && (!guestInfo.name || !guestInfo.phone || !guestInfo.address)) {
      toast.error('Please fill in all delivery information');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    // Simulate order placement
    toast.success('Order placed successfully!');
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <Package className="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some beautiful flowers to get started!</p>
          <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Shipping Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Login Prompt for Guests */}
            {!isLoggedIn && (
              <Card className="bg-accent/30">
                <CardContent className="p-6">
                  <p className="text-sm mb-3">
                    Already have an account?{' '}
                    <button
                      onClick={() => {
                        login();
                        toast.success('Logged in successfully!');
                      }}
                      className="text-primary font-semibold hover:underline"
                    >
                      Login here
                    </button>
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Shipping Information */}
            <Card>
              <CardHeader>
                <CardTitle>Delivery Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoggedIn ? (
                  // Logged in user - show saved addresses
                  <div className="space-y-4">
                    <Label>Select Delivery Address</Label>
                    <Select value={selectedAddressId} onValueChange={setSelectedAddressId}>
                      <SelectTrigger className="bg-input-background">
                        <SelectValue placeholder="Choose an address" />
                      </SelectTrigger>
                      <SelectContent>
                        {addresses.map((address) => (
                          <SelectItem key={address.id} value={address.id}>
                            <div className="text-left">
                              <div className="font-medium">{address.name} - {address.phone}</div>
                              <div className="text-sm text-muted-foreground">
                                {address.street}, {address.ward}, {address.district}, {address.city}
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/dashboard?tab=addresses')}
                      className="w-full sm:w-auto"
                    >
                      Manage Addresses
                    </Button>
                  </div>
                ) : (
                  // Guest user - show input form
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={guestInfo.name}
                        onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                        placeholder="Nguyễn Văn A"
                        className="bg-input-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={guestInfo.phone}
                        onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                        placeholder="0912345678"
                        className="bg-input-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address">Delivery Address *</Label>
                      <Textarea
                        id="address"
                        value={guestInfo.address}
                        onChange={(e) => setGuestInfo({ ...guestInfo, address: e.target.value })}
                        placeholder="Street, Ward, District, City"
                        rows={3}
                        className="bg-input-background"
                      />
                    </div>
                  </div>
                )}

                {/* Order Notes */}
                <div>
                  <Label htmlFor="notes">Order Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="E.g., Preferred delivery time, greeting card message, etc."
                    rows={4}
                    className="bg-input-background"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.productId} className="flex gap-3 pb-4 border-b border-border last:border-0">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <ImageWithFallback
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 mb-1">
                          {item.product.name}
                        </h4>
                        <p className="text-sm text-primary font-semibold mb-2">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center border border-border rounded">
                            <button
                              onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                              className="px-2 py-1 hover:bg-muted text-xs"
                            >
                              -
                            </button>
                            <span className="px-2 text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                              className="px-2 py-1 hover:bg-muted text-xs"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.productId)}
                            className="text-destructive hover:text-destructive/80 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-secondary">Free</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                {/* Place Order Button */}
                <Button
                  onClick={handlePlaceOrder}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  Place Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
