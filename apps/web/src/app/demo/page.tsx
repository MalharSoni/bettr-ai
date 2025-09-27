'use client';

import { useState } from 'react';
import { Button, Card, CardHeader, CardTitle, CardContent, Navbar } from '@bettr-ai/ui';
import { Search, ShoppingCart, Star, DollarSign } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  features: string[];
  imageUrl?: string;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'AirPods Pro (2nd Generation)',
    description: 'Active Noise Cancellation, Transparency mode, Spatial Audio, and all-day battery life.',
    price: 249,
    rating: 4.8,
    category: 'Electronics',
    features: ['Active Noise Cancellation', 'Spatial Audio', 'Water Resistant', '6-hour battery'],
  },
  {
    id: '2',
    name: 'Nike Air Max 270',
    description: 'Lifestyle shoes with Max Air unit in the heel for all-day comfort and style.',
    price: 150,
    rating: 4.6,
    category: 'Footwear',
    features: ['Max Air cushioning', 'Breathable mesh', 'Durable rubber sole', 'Lightweight'],
  },
  {
    id: '3',
    name: 'Kindle Paperwhite',
    description: 'Waterproof e-reader with a 6.8" display and adjustable warm light.',
    price: 139,
    rating: 4.7,
    category: 'Books & Media',
    features: ['Waterproof design', 'Adjustable warm light', '8GB storage', '10-week battery'],
  },
];

export default function DemoPage() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Product[]>([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setSearchPerformed(true);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock AI assistant logic - filter and rank products
    const filtered = mockProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.features.some(feature =>
        feature.toLowerCase().includes(query.toLowerCase())
      )
    );

    // If no direct matches, return top-rated products as suggestions
    const finalResults = filtered.length > 0 ? filtered : mockProducts.slice(0, 2);

    setResults(finalResults);
    setIsSearching(false);
  };

  const getAIRecommendationText = () => {
    if (!searchPerformed) return '';

    if (results.length === 0) {
      return "I couldn't find exact matches, but here are some popular products you might like:";
    }

    return `Based on your search for "${query}", I found ${results.length} product${results.length === 1 ? '' : 's'} that match your needs:`;
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              bettr-ai Shopping Assistant
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Tell me what you're looking for, and I'll help you find the perfect products with AI-powered recommendations.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="What are you looking for? (e.g., wireless headphones, running shoes, waterproof tablet)"
                      className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-100"
                      disabled={isSearching}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    disabled={isSearching || !query.trim()}
                  >
                    {isSearching ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        AI is finding the best matches...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4 mr-2" />
                        Search with AI
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendation Text */}
          {searchPerformed && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-lg p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">AI</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-brand-800 dark:text-brand-200 font-medium">
                      {getAIRecommendationText()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {results.length > 0 && (
            <div className="max-w-6xl mx-auto">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {results.map((product) => (
                  <Card key={product.id} className="hover:shadow-medium transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{product.name}</CardTitle>
                          <div className="flex items-center mt-2">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="ml-1 text-sm text-neutral-600 dark:text-neutral-400">
                                {product.rating}
                              </span>
                            </div>
                            <span className="mx-2 text-neutral-300">•</span>
                            <span className="text-sm text-neutral-600 dark:text-neutral-400">
                              {product.category}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center text-brand-600 dark:text-brand-400 font-bold">
                          <DollarSign className="w-4 h-4" />
                          {product.price}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                        {product.description}
                      </p>

                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                            Key Features:
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {product.features.map((feature, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs rounded-md"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Button variant="secondary" className="w-full">
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Demo Notice */}
          <div className="max-w-4xl mx-auto mt-12">
            <Card className="border-info-200 bg-info-50 dark:border-info-800 dark:bg-info-900/20">
              <CardContent className="pt-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-info-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">ℹ</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-medium text-info-800 dark:text-info-200">
                      Demo Mode
                    </h3>
                    <p className="text-info-700 dark:text-info-300 text-sm mt-1">
                      This is a demonstration of bettr-ai's shopping assistant capabilities.
                      In production, the AI would connect to real product databases and provide
                      personalized recommendations based on your preferences and purchase history.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}