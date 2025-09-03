import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { InfiniteLogo } from '@/components/ui/infinite-logo';
import { ShoppingBag, Crown, Heart, Sparkles } from 'lucide-react';

const HomeScreen: React.FC = () => {
  const features = [
    {
      icon: Crown,
      title: "Premium Quality",
      description: "Handcrafted jewelry with attention to every detail"
    },
    {
      icon: Heart,
      title: "Unisex Designs",
      description: "Beautiful pieces designed for everyone"
    },
    {
      icon: Sparkles,
      title: "Timeless Style",
      description: "Classic designs that never go out of fashion"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-16 lg:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
        <div className="relative max-w-4xl mx-auto">
          <InfiniteLogo className="justify-center mb-8" size={48} />
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Infinite Beauty
          </h1>
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our premium collection of watches, bracelets, and necklaces crafted for the modern individual
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Why Choose Infinity Links?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <feature.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
            Our Collections
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {['Watches', 'Bracelets', 'Necklaces'].map((category) => (
              <Link key={category} to="/shop" className="group">
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-primary">{category}</h3>
                  </div>
                  <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">
                      Explore our {category.toLowerCase()} collection
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Find Your Perfect Piece?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Browse our complete collection and discover jewelry that speaks to your style
          </p>
          <Link to="/shop">
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              Start Shopping
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;