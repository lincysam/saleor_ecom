import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { fetchProductDetailRequest } from '@/redux/product/product.actions';
import { addToCart, addToWishlist, removeFromWishlist } from '@/redux/cart/cart.actions';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import AppBreadcrumbs from '@/components/AppBreadcrumbs';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productDetail, loading, categories } = useSelector((state: RootState) => state.product);
  const wishlist = useSelector((state: RootState) => state.cart.wishlist);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductDetailRequest(id));
    }
  }, [dispatch, id]);

  if (loading || !productDetail) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-96 bg-muted rounded-lg mb-8" />
          <div className="h-8 bg-muted rounded w-3/4 mb-4" />
          <div className="h-6 bg-muted rounded w-1/2" />
        </div>
      </div>
    );
  }

  const isInWishlist = wishlist.includes(productDetail.id);

  // Resolve image URLs for assets defined as strings in mock data
  const assetMap = import.meta.glob('/src/assets/*', { eager: true, as: 'url' }) as Record<string, string>;
  const imageSrc = assetMap[productDetail.image] ?? productDetail.image;

  // Breadcrumb items (Home > Category > Subcategory > Leaf > Product)
  const breadcrumbItems = (() => {
    const items: { label: string; to?: string }[] = [];
    if (productDetail) {
      const cat = categories.find((c) => c.name === productDetail.category);
      if (cat) {
        items.push({ label: cat.name, to: `/category/${cat.id}` });
        const level2 = (cat.subcategories || []).find((s2) => {
          const hasDirect = s2.name === productDetail.subcategory;
          const hasSub = (s2.subcategories || []).some((s3) => s3.name === productDetail.subcategory);
          return hasDirect || hasSub;
        });
        if (level2) {
          items.push({ label: level2.name, to: `/category/${cat.id}/${level2.id}` });
          const level3 = (level2.subcategories || []).find((s3) => s3.name === productDetail.subcategory);
          if (level3) {
            items.push({ label: level3.name, to: `/category/${cat.id}/${level2.id}/${level3.id}` });
          }
        }
      } else {
        items.push({ label: 'Products', to: '/products' });
      }
      // Current page
      items.push({ label: productDetail.name });
    }
    return items;
  })();

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: productDetail.id,
      productId: productDetail.id,
      name: productDetail.name,
      price: productDetail.price,
      image: productDetail.image,
    }));
    toast.success('Added to cart!');
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(productDetail.id));
      toast.success('Removed from wishlist');
    } else {
      dispatch(addToWishlist(productDetail.id));
      toast.success('Added to wishlist');
    }
  };

  const handleBuyNow = () => {
    dispatch(addToCart({
      id: productDetail.id,
      productId: productDetail.id,
      name: productDetail.name,
      price: productDetail.price,
      image: productDetail.image,
    }));
    navigate('/cart');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < Math.floor(rating) ? 'fill-primary text-primary' : 'text-muted'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-4 md:py-8">
        {/* Breadcrumb - Hidden on mobile */}
        <AppBreadcrumbs items={breadcrumbItems} className="hidden md:block mb-6" />

        {/* Back Button - Hidden on mobile */}
        <Button variant="ghost" asChild className="hidden md:inline-flex mb-6">
          <Link to="/products">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          {/* Product Image */}
          <div>
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              {productDetail.discount && (
                <Badge className="absolute top-4 right-4 z-10 bg-destructive">
                  -{productDetail.discount}% OFF
                </Badge>
              )}
              <img
                src={imageSrc}
                alt={productDetail.name}
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-4 md:space-y-6">
            <div>
              <Badge variant="outline" className="mb-2 text-xs md:text-sm">{productDetail.brand}</Badge>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight">{productDetail.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <div className="flex">{renderStars(productDetail.rating)}</div>
                <span className="font-medium text-sm md:text-base">{productDetail.rating}</span>
                <span className="text-muted-foreground text-xs md:text-sm">
                  ({productDetail.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 md:gap-4 mb-4 md:mb-6 flex-wrap">
                <span className="text-3xl md:text-4xl font-bold text-primary">
                  ${productDetail.price.toFixed(2)}
                </span>
                {productDetail.originalPrice && (
                  <span className="text-xl md:text-2xl text-muted-foreground line-through">
                    ${productDetail.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {productDetail.inStock ? (
                  <Badge className="bg-success text-white">In Stock</Badge>
                ) : (
                  <Badge variant="destructive">Out of Stock</Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="flex gap-3 md:gap-4 flex-1">
                  <Button
                    size="lg"
                    className="flex-1 h-11 md:h-12 text-sm md:text-base"
                    onClick={handleAddToCart}
                    disabled={!productDetail.inStock}
                  >
                    <ShoppingCart className="mr-2 h-4 md:h-5 w-4 md:w-5" />
                    <span className="hidden sm:inline">Add to Cart</span>
                    <span className="sm:hidden">Add</span>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleToggleWishlist}
                    className={`h-11 md:h-12 px-4 md:px-6 ${isInWishlist ? 'text-destructive' : ''}`}
                  >
                    <Heart className={`h-4 md:h-5 w-4 md:w-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </Button>
                </div>
                <Button
                  size="lg"
                  variant="default"
                  className="h-11 md:h-12 text-sm md:text-base bg-accent hover:bg-accent/90 text-accent-foreground font-bold sm:min-w-[140px]"
                  onClick={handleBuyNow}
                  disabled={!productDetail.inStock}
                >
                  Buy Now
                </Button>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Description</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{productDetail.description}</p>
            </div>

            <Separator />

            {/* Features */}
            <div>
              <h2 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Key Features</h2>
              <ul className="space-y-2">
                {productDetail.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm md:text-base">
                    <span className="text-primary mt-0.5 md:mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              <Card className="p-3 md:p-4 text-center">
                <Truck className="h-6 md:h-8 w-6 md:w-8 text-primary mx-auto mb-1.5 md:mb-2" />
                <p className="text-xs md:text-sm font-medium">Free Shipping</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">On orders over $50</p>
              </Card>
              <Card className="p-3 md:p-4 text-center">
                <Shield className="h-6 md:h-8 w-6 md:w-8 text-primary mx-auto mb-1.5 md:mb-2" />
                <p className="text-xs md:text-sm font-medium">1 Year Warranty</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">Full coverage</p>
              </Card>
              <Card className="p-3 md:p-4 text-center">
                <RotateCcw className="h-6 md:h-8 w-6 md:w-8 text-primary mx-auto mb-1.5 md:mb-2" />
                <p className="text-xs md:text-sm font-medium">30 Day Returns</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">Money back guarantee</p>
              </Card>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-8 md:mt-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-8">Customer Reviews</h2>
          <Card className="p-6 md:p-8 text-center text-muted-foreground">
            <p className="text-sm md:text-base">Reviews coming soon...</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
