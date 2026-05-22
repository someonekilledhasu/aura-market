import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/lib/CartContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const categoryLabels = {
  electronics: 'Electronics',
  clothing: 'Clothing',
  home: 'Home & Garden',
  books: 'Books',
  sports: 'Sports',
  beauty: 'Beauty',
  food: 'Food & Drink',
  other: 'Other',
};

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="bg-card rounded-xl overflow-hidden border hover:shadow-lg transition-all duration-300">
          <div className="aspect-square bg-muted relative overflow-hidden">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <ShoppingCart className="w-12 h-12 opacity-20" />
              </div>
            )}
            {product.featured && (
              <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground gap-1">
                <Star className="w-3 h-3" /> Featured
              </Badge>
            )}
            {product.stock <= 0 && (
              <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                <Badge variant="secondary" className="text-sm">Out of Stock</Badge>
              </div>
            )}
          </div>
          <div className="p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {categoryLabels[product.category] || product.category}
            </p>
            <h3 className="font-medium text-foreground leading-tight mb-2 line-clamp-2">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">
                ${product.price?.toFixed(2)}
              </span>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}