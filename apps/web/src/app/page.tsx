import { Navbar } from '@/components/Navbar';
import { AffiliateCard } from '@/components/AffiliateCard';
import { rankProducts } from '@/modules/ai/ranking';

// Mock data to demonstrate the system working
const MOCK_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Wireless Noise-Cancelling Headphones Pro',
    marketplace: 'Amazon',
    metrics: { ctr: 0.08, cvr: 0.03, commission: 25, popularity: 85 }
  },
  {
    id: 'prod-2',
    name: 'Ergonomic Office Chair (Mesh)',
    marketplace: 'Tokopedia',
    metrics: { ctr: 0.05, cvr: 0.01, commission: 15, popularity: 60 }
  },
  {
    id: 'prod-3',
    name: 'Mechanical Gaming Keyboard RGB',
    marketplace: 'Shopee',
    metrics: { ctr: 0.12, cvr: 0.05, commission: 12, popularity: 95 }
  },
  {
    id: 'prod-4',
    name: '4K Mirrorless Digital Camera',
    marketplace: 'Amazon',
    metrics: { ctr: 0.03, cvr: 0.005, commission: 80, popularity: 40 }
  }
];

export default function LandingPage() {
  // Use our AI Ranking Engine to sort products for maximum profit
  const rankedProducts = rankProducts(MOCK_PRODUCTS);
  const mockTrackingId = 'user_abc123'; // In real app, derived from auth session

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Maximize Your <span className="text-blue-600">Affiliate Profit</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our AI-driven aggregator automatically ranks products from top marketplaces 
            to ensure you promote the highest-converting items.
          </p>
          
          <div className="mt-8 max-w-xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full px-5 py-4 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 pr-12 transition-all"
            />
            <button className="absolute right-3 top-3 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
              🔍
            </button>
          </div>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">AI Recommended Products</h2>
          <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
            Ranked by Profitability
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="search-results">
          {rankedProducts.map(product => (
            <AffiliateCard 
              key={product.id} 
              product={product} 
              trackingId={mockTrackingId} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}
