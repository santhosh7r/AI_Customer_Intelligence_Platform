const predictions = [
  { label: 'Likely to Churn (30 days)', value: 342, severity: 'high' },
  { label: 'Upsell Opportunity', value: 1205, severity: 'positive' },
  { label: 'Re-engagement Candidates', value: 876, severity: 'medium' },
  { label: 'High CLV Prospects', value: 534, severity: 'positive' },
]

export default function PredictiveAnalytics() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium mb-4">Predictive Insights</h3>
      <div className="space-y-4">
        {predictions.map((pred) => (
          <div key={pred.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">{pred.label}</span>
            <span className={`text-lg font-bold ${
              pred.severity === 'high' ? 'text-red-600' :
              pred.severity === 'positive' ? 'text-emerald-600' : 'text-amber-600'
            }`}>
              {pred.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
