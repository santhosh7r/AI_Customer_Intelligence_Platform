const sentimentData = [
  { channel: 'Email', positive: 72, neutral: 18, negative: 10 },
  { channel: 'Social Media', positive: 65, neutral: 20, negative: 15 },
  { channel: 'Support Tickets', positive: 45, neutral: 30, negative: 25 },
  { channel: 'Reviews', positive: 78, neutral: 14, negative: 8 },
  { channel: 'Chat', positive: 68, neutral: 22, negative: 10 },
]

export default function SentimentOverview() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium mb-4">Sentiment Analysis by Channel</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">Channel</th>
              <th className="text-center py-3 px-4">Positive</th>
              <th className="text-center py-3 px-4">Neutral</th>
              <th className="text-center py-3 px-4">Negative</th>
              <th className="text-left py-3 px-4">Distribution</th>
            </tr>
          </thead>
          <tbody>
            {sentimentData.map((row) => (
              <tr key={row.channel} className="border-b">
                <td className="py-3 px-4 font-medium">{row.channel}</td>
                <td className="text-center py-3 px-4 text-green-600">{row.positive}%</td>
                <td className="text-center py-3 px-4 text-gray-500">{row.neutral}%</td>
                <td className="text-center py-3 px-4 text-red-600">{row.negative}%</td>
                <td className="py-3 px-4">
                  <div className="flex h-3 rounded-full overflow-hidden">
                    <div className="bg-green-500" style={{ width: `${row.positive}%` }} />
                    <div className="bg-gray-300" style={{ width: `${row.neutral}%` }} />
                    <div className="bg-red-500" style={{ width: `${row.negative}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
