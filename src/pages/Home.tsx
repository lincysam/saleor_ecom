import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '@/redux/store';
import { fetchProductsRequest, fetchCategoriesRequest } from '@/redux/product/product.actions';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ArrowRight, TrendingUp, Zap, Shield } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, categories } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(fetchProductsRequest());
    dispatch(fetchCategoriesRequest());
  }, [dispatch]);

  const dealProducts = products.filter(p => p.discount).slice(0, 4);
  const featuredProducts = products.slice(0, 8);
  
  // Get flagship smartphones with good discounts
  const flagshipDeals = products.filter(p => 
    (p.subcategory === 'Android Phones' || p.subcategory === 'iPhones') && 
    p.discount && p.discount >= 8
  ).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroBanner})` }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <Badge className="mb-3 md:mb-4 text-sm md:text-lg px-4 md:px-6 py-1.5 md:py-2 bg-primary">New Arrivals</Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 animate-fade-in">
            Shop Smart, Live Better
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Discover amazing deals on electronics, fashion, and home goods
          </p>
          <Button size="lg" className="text-sm md:text-lg px-6 md:px-8 animate-scale-in">
            Shop Now <ArrowRight className="ml-2 h-4 md:h-5 w-4 md:w-5" />
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-card-hover transition-shadow">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Best Prices</h3>
              <p className="text-muted-foreground">Unbeatable deals on top brands</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-card-hover transition-shadow">
              <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
              <p className="text-muted-foreground">Free delivery on orders over $50</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-card-hover transition-shadow">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-muted-foreground">100% secure transactions</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {categories.slice(0, 5).map((category) => (
              <Link 
                key={category.id} 
                to={`/category/${category.id}`}
                className="group"
              >
                <Card className="p-4 md:p-6 text-center hover:shadow-card-hover transition-all hover:scale-105">
                  <h3 className="font-semibold text-sm md:text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {category.name}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">
                    Explore →
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Smartphone Deals */}
      {flagshipDeals.length > 0 && (
        <section className="py-8 md:py-12 bg-gradient-to-br from-accent/5 via-primary/5 to-accent/10">
          <div className="container mx-auto px-4">
            <Card className="border-2 border-accent/20 bg-gradient-to-r from-background to-accent/5 overflow-hidden">
              <div className="p-4 md:p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                      <Badge className="bg-accent text-accent-foreground text-sm md:text-lg px-3 md:px-4 py-0.5 md:py-1">
                        Up to 40% off
                      </Badge>
                      <Badge variant="outline" className="text-xs md:text-base px-2 md:px-3 py-0.5 md:py-1">
                        Limited Time
                      </Badge>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      Best Deals on Flagship Smartphones
                    </h2>
                    <p className="text-sm md:text-lg text-muted-foreground">
                      Premium phones at unbeatable prices - iPhone & Android
                    </p>
                  </div>
                  <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground whitespace-nowrap w-full md:w-auto text-sm md:text-base">
                    <Link to="/category/electronics/smartphones">
                      Explore More <ArrowRight className="ml-2 h-4 md:h-5 w-4 md:w-5" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {flagshipDeals.map((product) => (
                    <ProductCard key={product.id} product={product} showAddToCart={false} />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Deals of the Day */}
      {dealProducts.length > 0 && (
        <section className="py-8 md:py-12 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Today's Best Deals</h2>
                <p className="text-sm md:text-base text-muted-foreground">Limited time offers - don't miss out!</p>
              </div>
              <Button variant="outline" asChild className="w-full sm:w-auto text-sm md:text-base">
                <Link to="/deals">View All Deals</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {dealProducts.map((product) => (
                <ProductCard key={product.id} product={product} showAddToCart={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
            <Button variant="outline" asChild className="w-full sm:w-auto text-sm md:text-base">
              <Link to="/products">View All</Link>
            </Button>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="h-80 md:h-96 animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} showAddToCart={false} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">Join Our Newsletter</h2>
          <p className="text-base md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
            Get exclusive deals and updates delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 md:py-3 rounded-md bg-background text-foreground text-sm md:text-base"
            />
            <Button size="lg" className="w-full sm:w-auto">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
