import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ExpenseChart({ expenses }) {
  const categories = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(categories),
    datasets: [{
      data: Object.values(categories),
      backgroundColor: ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#3b82f6'],
      borderWidth: 1,
    }]
  };

  const options = {
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
      <h3 className="font-semibold text-gray-700 mb-4">Expenses by Category</h3>
      <div className="w-64 h-64">
        {expenses.length > 0 ? <Pie data={data} options={options} /> : <p className="text-gray-400 mt-10">No data yet</p>}
      </div>
    </div>
  );
}