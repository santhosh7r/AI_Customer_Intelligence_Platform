const segments = [
  { name: 'High Value', count: 2340, color: 'bg-emerald-500', pct: 19 },
  { name: 'Growth Potential', count: 3890, color: 'bg-blue-500', pct: 31 },
  { name: 'At Risk', count: 1560, color: 'bg-amber-500', pct: 13 },
  { name: 'New Customers', count: 2980, color: 'bg-purple-500', pct: 24 },
  { name: 'Dormant', count: 1680, color: 'bg-gray-400', pct: 13 },
]

export default function CustomerSegmentation() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium mb-4">Customer Segments</h3>
      <div className="space-y-4">
        {segments.map((seg) => (
          <div key={seg.name} className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${seg.color}`} />
            <div className="flex-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{seg.name}</span>
                <span className="text-gray-500">{seg.count.toLocaleString()} ({seg.pct}%)</span>
              </div>
              <div className="mt-1 bg-gray-100 rounded-full h-2">
                <div className={`${seg.color} h-2 rounded-full`} style={{ width: `${seg.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
