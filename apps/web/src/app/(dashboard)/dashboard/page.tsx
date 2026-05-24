import { Navbar } from '@/components/Navbar';
import { TrendingUp, MousePointerClick, ShoppingCart, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Affiliate Dashboard</h1>
          <p className="text-gray-500 mt-1">Track your performance and maximize revenue.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <MetricCard 
            title="Total Clicks" 
            value="1,248" 
            trend="+12%" 
            icon={<MousePointerClick className="w-5 h-5 text-blue-600" />} 
          />
          <MetricCard 
            title="Conversions" 
            value="42" 
            trend="+5%" 
            icon={<ShoppingCart className="w-5 h-5 text-green-600" />} 
          />
          <MetricCard 
            title="Avg. CTR" 
            value="3.4%" 
            trend="-0.2%" 
            icon={<TrendingUp className="w-5 h-5 text-purple-600" />} 
            trendDown
          />
          <MetricCard 
            title="Revenue" 
            value="$845.20" 
            trend="+24%" 
            icon={<span className="text-orange-600 font-bold">$</span>} 
          />
        </div>

        {/* Funnel & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Click Funnel</h2>
            <div className="h-64 flex items-end justify-between gap-4">
              {/* Mock Bar Chart */}
              {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                <div key={i} className="w-full bg-blue-100 rounded-t-md relative group">
                  <div 
                    className="absolute bottom-0 w-full bg-blue-600 rounded-t-md transition-all group-hover:bg-blue-700"
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-400">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6" data-testid="dashboard-recommendations">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Security & Fraud
            </h2>
            <div className="space-y-4">
              <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                <p className="text-sm font-medium text-red-800">12 Fraudulent Clicks Blocked</p>
                <p className="text-xs text-red-600 mt-1">High velocity IPs automatically mitigated.</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                <p className="text-sm font-medium text-green-800">RLS Active</p>
                <p className="text-xs text-green-600 mt-1">Your data is secured and isolated.</p>
              </div>
            </div>
            
            <h2 className="text-lg font-semibold text-gray-900 mt-8 mb-4">AI Tips</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex gap-2"><span>💡</span> Focus on "Gaming Keyboards" - high CVR detected.</li>
              <li className="flex gap-2"><span>📉</span> "Digital Cameras" popularity dropping.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

function MetricCard({ title, value, trend, icon, trendDown = false }: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      </div>
      <div className="mt-auto">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <p className={`text-sm mt-2 font-medium ${trendDown ? 'text-red-500' : 'text-green-500'}`}>
          {trend} from last month
        </p>
      </div>
    </div>
  );
}
