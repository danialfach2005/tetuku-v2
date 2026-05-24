import { Navbar } from '@/components/Navbar';
import { AffiliateCard } from '@/components/AffiliateCard';
import { rankProducts } from '@/modules/ai/ranking';

export default function CategoryPage() {
  const MOCK_TECH_PRODUCTS = [
    {
      id: 'tech-1',
      name: 'Ultra-Wide Gaming Monitor 34"',
      marketplace: 'Amazon',
      metrics: { ctr: 0.15, cvr: 0.08, commission: 45, popularity: 92 }
    },
    {
      id: 'tech-2',
      name: 'Wireless Ergonomic Mouse',
      marketplace: 'Shopee',
      metrics: { ctr: 0.08, cvr: 0.04, commission: 8, popularity: 75 }
    }
  ];

  const rankedProducts = rankProducts(MOCK_TECH_PRODUCTS);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Technology & Gadgets</h1>
          <p className="text-gray-600">Browse the highest converting tech affiliate products selected by AI.</p>
        </div>

        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {['All Tech', 'Computers', 'Audio', 'Gaming', 'Accessories'].map((cat, i) => (
            <button 
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                i === 0 ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rankedProducts.map(product => (
            <AffiliateCard key={product.id} product={product} trackingId="user_demo" />
          ))}
        </div>
      </main>
    </div>
  );
}
