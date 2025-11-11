import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { clearCart } from '@/redux/cart/cart.actions';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, CreditCard, Wallet, Smartphone, Shield, Truck } from 'lucide-react';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state: RootState) => state.cart);
  const [step, setStep] = useState<'address' | 'payment'>('address');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const tax = total * 0.1;
  const finalTotal = total + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `ORD${Date.now()}`;
    dispatch(clearCart());
    toast.success('Order placed successfully!');
    navigate('/order-confirmation', { state: { orderId, total: finalTotal } });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-4 md:mb-8 gap-2 md:gap-4">
            <div className={`flex items-center gap-1.5 md:gap-2 ${step === 'address' ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base ${step === 'address' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                1
              </div>
              <span className="font-semibold hidden sm:inline text-sm md:text-base">Delivery Address</span>
            </div>
            <ChevronRight className="h-4 md:h-5 w-4 md:w-5 text-muted-foreground" />
            <div className={`flex items-center gap-1.5 md:gap-2 ${step === 'payment' ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base ${step === 'payment' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                2
              </div>
              <span className="font-semibold hidden sm:inline text-sm md:text-base">Payment Options</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
            <div className="lg:col-span-2">
              {step === 'address' ? (
                <Card className="p-4 md:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                    <Truck className="h-5 md:h-6 w-5 md:w-6" />
                    Delivery Address
                  </h2>
                  <form onSubmit={handleAddressSubmit} className="space-y-3 md:space-y-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Address (House No, Building, Street) *</Label>
                      <Input
                        id="address"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your address"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          name="state"
                          required
                          value={formData.state}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="zipCode">Pin Code *</Label>
                        <Input
                          id="zipCode"
                          name="zipCode"
                          required
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          placeholder="6 digits"
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full text-sm md:text-base" size="lg">
                      Continue to Payment
                    </Button>
                  </form>
                </Card>
              ) : (
                <Card className="p-4 md:p-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                    <Shield className="h-5 md:h-6 w-5 md:w-6" />
                    Payment Options
                  </h2>
                  <form onSubmit={handlePlaceOrder} className="space-y-4 md:space-y-6">
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                          <CreditCard className="h-5 w-5" />
                          <div>
                            <div className="font-semibold">Credit / Debit Card</div>
                            <div className="text-sm text-muted-foreground">Visa, Mastercard, Rupay and more</div>
                          </div>
                        </Label>
                      </div>
                      <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <RadioGroupItem value="upi" id="upi" />
                        <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Smartphone className="h-5 w-5" />
                          <div>
                            <div className="font-semibold">UPI</div>
                            <div className="text-sm text-muted-foreground">Google Pay, PhonePe, Paytm & more</div>
                          </div>
                        </Label>
                      </div>
                      <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex items-center gap-2 cursor-pointer flex-1">
                          <Wallet className="h-5 w-5" />
                          <div>
                            <div className="font-semibold">Cash on Delivery</div>
                            <div className="text-sm text-muted-foreground">Pay when you receive</div>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {paymentMethod === 'card' && (
                      <div className="space-y-4 pt-4 border-t">
                        <div>
                          <Label htmlFor="cardNumber">Card Number *</Label>
                          <Input
                            id="cardNumber"
                            name="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            required
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cardName">Name on Card *</Label>
                          <Input
                            id="cardName"
                            name="cardName"
                            required
                            value={formData.cardName}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiryDate">Valid Through *</Label>
                            <Input
                              id="expiryDate"
                              name="expiryDate"
                              placeholder="MM/YY"
                              required
                              value={formData.expiryDate}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV *</Label>
                            <Input
                              id="cvv"
                              name="cvv"
                              placeholder="123"
                              required
                              maxLength={3}
                              value={formData.cvv}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'upi' && (
                      <div className="pt-4 border-t">
                        <Label htmlFor="upiId">UPI ID *</Label>
                        <Input
                          id="upiId"
                          name="upiId"
                          placeholder="yourname@upi"
                          required
                          value={formData.upiId}
                          onChange={handleInputChange}
                        />
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-3 md:pt-4">
                      <Button type="button" variant="outline" onClick={() => setStep('address')} className="flex-1 text-sm md:text-base">
                        Back to Address
                      </Button>
                      <Button type="submit" className="flex-1 text-sm md:text-base" size="lg">
                        Place Order
                      </Button>
                    </div>
                  </form>
                </Card>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-4 md:p-6 sticky top-20 md:top-24">
                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Order Summary</h3>
                <div className="space-y-2 md:space-y-3 mb-3 md:mb-4 max-h-52 md:max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-2 md:gap-3">
                      <img src={item.image} alt={item.name} className="w-12 md:w-16 h-12 md:h-16 object-cover rounded" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm font-medium line-clamp-2">{item.name}</p>
                        <p className="text-xs md:text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-sm md:text-base">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <Separator className="my-3 md:my-4" />
                <div className="space-y-1.5 md:space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium text-success">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (GST)</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                </div>
                <Separator className="my-3 md:my-4" />
                <div className="flex justify-between text-base md:text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="text-primary">${finalTotal.toFixed(2)}</span>
                </div>
                <div className="mt-4 md:mt-6 p-3 md:p-4 bg-success/10 rounded-md text-xs md:text-sm">
                  <p className="flex items-center gap-2 text-success font-medium">
                    <Shield className="h-3.5 md:h-4 w-3.5 md:w-4" />
                    Safe and Secure Payments
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
