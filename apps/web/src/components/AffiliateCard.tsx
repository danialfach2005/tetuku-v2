'use client';

import { motion } from 'framer-motion';
import { generateAffiliateLink } from '../modules/affiliate/generator';
import { ProductMetrics } from '../modules/ai/ranking';
import { ExternalLink, TrendingUp, DollarSign } from 'lucide-react';

interface AffiliateCardProps {
  product: {
    id: string;
    name: string;
    marketplace: string;
    metrics: ProductMetrics;
  };
  trackingId: string;
}

export function AffiliateCard({ product, trackingId }: AffiliateCardProps) {
  // Use a relative path to our Edge API
  // In a real app, baseUrl would come from env
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const affiliateUrl = generateAffiliateLink(baseUrl, product.id, trackingId);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col transition-shadow hover:shadow-md"
      data-testid="product-card"
    >
      <div className="h-48 bg-gray-50 flex items-center justify-center p-6 border-b border-gray-100 relative">
        <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
          {product.marketplace}
        </div>
        <span className="text-4xl">🛍️</span>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="mt-auto space-y-3 pt-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span>{(product.metrics.cvr * 100).toFixed(1)}% Conv.</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-blue-500" />
              <span>${product.metrics.commission} Comm.</span>
            </div>
          </div>
          
          <a
            href={affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
          >
            Get Affiliate Link <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
