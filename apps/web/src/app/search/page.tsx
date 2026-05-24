import { Navbar } from '@/components/Navbar';
import { Search, Filter } from 'lucide-react';

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || '';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            {query ? `Search Results for "${query}"` : 'Browse Products'}
          </h1>
          
          <div className="flex w-full md:w-auto gap-4">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                defaultValue={query}
                placeholder="Search products..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 font-medium text-gray-700">
              <Filter className="w-5 h-5" /> Filters
            </button>
          </div>
        </div>

        {/* Empty state for search demonstrating no results gracefully */}
        <div className="bg-white rounded-xl border border-gray-100 p-16 text-center shadow-sm">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No products found</h2>
          <p className="text-gray-500">We couldn't find any products matching your search criteria. Try different keywords or browse categories.</p>
        </div>
      </main>
    </div>
  );
}
