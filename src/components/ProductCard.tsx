import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/redux/product/product.types';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, addToWishlist, removeFromWishlist } from '@/redux/cart/cart.actions';
import { RootState } from '@/redux/store';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export const ProductCard = ({ product, showAddToCart = true }: ProductCardProps) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);
  const isInWishlist = wishlist.includes(product.id);

  // Resolve image URLs for assets defined as strings in mock data
  const assetMap = import.meta.glob('/src/assets/*', { eager: true, as: 'url' }) as Record<string, string>;
  const imageSrc = assetMap[product.image] ?? product.image;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    }));
    toast.success('Added to cart!');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
      toast.success('Removed from wishlist');
    } else {
      dispatch(addToWishlist(product.id));
      toast.success('Added to wishlist');
    }
  };

  return (
    <Link to={`/product/${product.id}`}>
      <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in bg-card border-border/40">
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          {product.discount && (
            <Badge className="bg-gradient-to-r from-destructive to-destructive/90 text-destructive-foreground font-bold text-sm px-3 py-1.5 shadow-lg">
              -{product.discount}%
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={`h-9 w-9 rounded-full bg-background/95 backdrop-blur-sm shadow-md hover:bg-background hover:scale-110 transition-all ${
              isInWishlist ? 'text-accent' : 'text-muted-foreground hover:text-accent'
            }`}
            onClick={handleToggleWishlist}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

        <div className="aspect-square overflow-hidden bg-gradient-to-br from-muted/40 to-muted/20">
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        <div className="p-3 md:p-5 space-y-2.5 md:space-y-3.5">
          <div className="flex items-center gap-1.5 text-xs md:text-sm">
            <div className="flex items-center gap-0.5 px-1.5 md:px-2 py-0.5 bg-success/10 rounded">
              <Star className="h-3 md:h-3.5 w-3 md:w-3.5 fill-success text-success" />
              <span className="font-bold text-success text-xs md:text-sm">{product.rating}</span>
            </div>
            <span className="text-muted-foreground text-[10px] md:text-xs">({product.reviewCount.toLocaleString()})</span>
          </div>

          <h3 className="font-semibold text-sm md:text-base text-foreground line-clamp-2 min-h-[2.5rem] md:min-h-[3rem] group-hover:text-primary transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-xs md:text-sm text-muted-foreground font-medium">{product.brand}</p>

          <div className="flex items-baseline gap-2 md:gap-2.5 pt-1">
            <span className="text-2xl md:text-3xl font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <div className="flex flex-col">
                <span className="text-xs md:text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          {showAddToCart && (
            <Button
              className="w-full shadow-md hover:shadow-lg transition-all font-semibold h-9 md:h-11 text-xs md:text-sm"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="mr-1.5 md:mr-2 h-3.5 md:h-4 w-3.5 md:w-4" />
              <span className="hidden sm:inline">Add to Cart</span>
              <span className="sm:hidden">Add</span>
            </Button>
          )}
        </div>
      </Card>
    </Link>
  );
};
