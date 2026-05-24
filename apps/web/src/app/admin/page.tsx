import { Navbar } from '@/components/Navbar';
import { ShieldAlert, Database, Users, TrendingUp } from 'lucide-react';

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Control Panel</h1>
          <p className="text-gray-500 mt-1">Platform overview and security management.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <AdminStatCard title="Total Users" value="12,482" icon={<Users />} color="text-blue-600" bg="bg-blue-100" />
          <AdminStatCard title="Active Affiliates" value="3,105" icon={<TrendingUp />} color="text-green-600" bg="bg-green-100" />
          <AdminStatCard title="Total Products" value="85,214" icon={<Database />} color="text-purple-600" bg="bg-purple-100" />
          <AdminStatCard title="Blocked Bots" value="1,492" icon={<ShieldAlert />} color="text-red-600" bg="bg-red-100" />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Fraud Logs</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Hash</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Just now</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">e3b0c442...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">High velocity (Rate Limited)</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium"><button className="text-blue-600 hover:text-blue-900">Ban IP</button></td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">5 mins ago</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">f4a2b911...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600">Bot User-Agent Detected</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium"><button className="text-blue-600 hover:text-blue-900">Ban IP</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function AdminStatCard({ title, value, icon, color, bg }: any) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
      <div className={`p-4 rounded-full ${bg} ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
