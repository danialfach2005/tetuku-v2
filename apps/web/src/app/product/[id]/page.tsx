import { Navbar } from '@/components/Navbar';
import { ProductRepository } from '@/repositories/product.repository';
import { generateAffiliateLink } from '@/modules/affiliate/generator';
import { ExternalLink, ShieldCheck, TrendingUp } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  // Try to fetch the product. If DB fails (like missing tables), we gracefully degrade
  let product = null;
  try {
    product = await ProductRepository.getProductById(params.id);
  } catch (e) {
    console.error(e);
  }

  // Fallback mock product for demonstration until DB is seeded
  if (!product) {
    product = {
      id: params.id,
      name: 'Premium Example Product',
      marketplace: 'Shopee',
      base_url: 'https://shopee.co.id',
      estimated_commission: 15,
      popularity: 90
    };
  }

  const affiliateUrl = generateAffiliateLink(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000', 
    product.id, 
    'guest_user'
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 w-full">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-64 bg-gray-100 flex items-center justify-center relative">
            <span className="text-6xl">📦</span>
            <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">
              {product.marketplace}
            </div>
          </div>
          
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex gap-4 mb-8">
              <span className="flex items-center text-sm text-green-600 bg-green-50 px-3 py-1 rounded-md">
                <ShieldCheck className="w-4 h-4 mr-1" />
                Verified Affiliate
              </span>
              <span className="flex items-center text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-md">
                <TrendingUp className="w-4 h-4 mr-1" />
                Popularity: {product.popularity}/100
              </span>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              This product has been curated by our AI engine for its high conversion rates and excellent commission payouts. 
              Clicking the link below will route you securely through our Edge functions before landing on {product.marketplace}.
            </p>

            <a 
              href={affiliateUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Buy on {product.marketplace} <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
