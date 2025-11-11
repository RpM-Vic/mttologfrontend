import type { Ilist } from '../../interfaces';

interface EditableTableProps {
  list: Ilist[];
  setList: React.Dispatch<React.SetStateAction<Ilist[]>>;
}

export const EditableTable: React.FC<EditableTableProps> = ({
  list,
  setList,
}) => {
  function updateLocation(index: number, value: string) {
    setList((prevList) =>
      prevList.map((item, i) =>
        i === index ? { ...item, location: value } : item
      )
    );
  }

  function updateDescription(index: number, value: string) {
    setList((prevList) =>
      prevList.map((item, i) =>
        i === index ? { ...item, description: value } : item
      )
    );
    console.log(list);
  }

  function stopActivity(index: number) {
    setList((prevList) =>
      prevList.map((item, i) =>
        i === index ? { ...item, finishedAt: new Date() } : item
      )
    );
  }
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {list.map((item, i) => (
              <tr
                key={i}
                className={`transition-colors duration-150 ${
                  item.finishedAt
                    ? 'bg-green-50 hover:bg-green-100'
                    : 'bg-white hover:bg-gray-50'
                }`}
              >
                <td className="p-2">
                  <textarea
                    value={item.location}
                    onChange={(e) => updateLocation(i, e.target.value)}
                    className="w-full overflow-scroll px-2 resize-none border border-gray-300 rounded-md"
                    placeholder="Enter location..."
                  ></textarea>
                </td>
                <td>
                  <textarea
                    onChange={(e) => updateDescription(i, e.target.value)}
                    placeholder="Enter description..."
                    className="overflow-scroll px-2 resize-none border border-gray-300 rounded-md"
                    value={item.description}
                  ></textarea>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => stopActivity(i)}
                    disabled={!!item.finishedAt}
                    className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                      item.finishedAt
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                    }`}
                  >
                    {item.finishedAt ? 'Completed' : 'Stop Activity'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {list.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-600">
            No activities yet
          </h3>
          <p className="text-gray-500 mt-1">
            Start your first activity to begin tracking!
          </p>
        </div>
      )}
    </div>
  );
};
