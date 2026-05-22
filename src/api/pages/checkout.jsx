import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useCart } from '@/lib/CartContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Loader2, CheckCircle2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    shipping_address: '',
    shipping_city: '',
    shipping_zip: '',
    notes: '',
  });

  useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      setForm(prev => ({
        ...prev,
        customer_name: u.full_name || '',
        customer_email: u.email || '',
      }));
    }).catch(() => {});
  }, []);

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingCart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-semibold mb-2">Nothing to checkout</h2>
        <p className="text-muted-foreground mb-6">Add some items to your cart first.</p>
        <Link to="/"><Button>Go Shopping</Button></Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customer_name || !form.customer_email || !form.shipping_address) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    await base44.entities.Order.create({
      items,
      total,
      status: 'pending',
      ...form,
    });
    clearCart();
    setLoading(false);
    toast.success('Order placed successfully!');
    navigate('/orders');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Button variant="ghost" size="sm" className="mb-6 gap-2" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-semibold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-xl border p-6">
                <h2 className="font-semibold text-lg mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" value={form.customer_name} onChange={e => setForm({ ...form, customer_name: e.target.value })} required />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" value={form.customer_email} onChange={e => setForm({ ...form, customer_email: e.target.value })} required />
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl border p-6">
                <h2 className="font-semibold text-lg mb-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input id="address" value={form.shipping_address} onChange={e => setForm({ ...form, shipping_address: e.target.value })} required />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" value={form.shipping_city} onChange={e => setForm({ ...form, shipping_city: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="zip">Zip Code</Label>
                      <Input id="zip" value={form.shipping_zip} onChange={e => setForm({ ...form, shipping_zip: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="notes">Order Notes</Label>
                    <Textarea id="notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Special instructions..." />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-card rounded-xl border p-6 sticky top-24">
                <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4">
                  {items.map(item => (
                    <div key={item.product_id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate mr-2">{item.product_name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-semibold text-lg mb-6">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <Button type="submit" className="w-full gap-2" size="lg" disabled={loading}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}