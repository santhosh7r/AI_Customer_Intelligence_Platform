import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const kpiData = [
  { name: 'Total Customers', value: '12,450', change: '+8.2%' },
  { name: 'Active Users', value: '9,832', change: '+12.5%' },
  { name: 'Avg. CLV', value: 'AED 4,250', change: '+5.1%' },
  { name: 'Churn Rate', value: '3.2%', change: '-1.8%' },
]

const monthlyData = [
  { month: 'May', customers: 1200, revenue: 45000 },
  { month: 'Jun', customers: 1350, revenue: 52000 },
  { month: 'Jul', customers: 1500, revenue: 58000 },
  { month: 'Aug', customers: 1680, revenue: 63000 },
  { month: 'Sep', customers: 1850, revenue: 71000 },
  { month: 'Oct', customers: 2100, revenue: 82000 },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {kpiData.map((kpi) => (
          <div key={kpi.name} className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500">{kpi.name}</p>
            <p className="text-2xl font-bold mt-1">{kpi.value}</p>
            <p className={`text-sm mt-1 ${kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {kpi.change} from last month
            </p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium mb-4">Monthly Customer Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="customers" fill="#00c8b4" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
