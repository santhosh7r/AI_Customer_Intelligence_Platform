import Dashboard from '../components/Dashboard'
import CustomerSegmentation from '../components/CustomerSegmentation'
import PredictiveAnalytics from '../components/PredictiveAnalytics'
import SentimentOverview from '../components/SentimentOverview'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">
            Customer Intelligence Platform
          </h1>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <Dashboard />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CustomerSegmentation />
          <PredictiveAnalytics />
        </div>
        <SentimentOverview />
      </div>
    </main>
  )
}
