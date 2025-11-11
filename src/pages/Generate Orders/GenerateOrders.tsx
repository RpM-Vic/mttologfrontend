import { useEffect, useState } from 'react';
import { createOrder, getUsers } from '../../graphql/queries';

interface IGenerateOrderInput {
  user: { user_id: string; name: string };
  sub_area: { sub_area_id: number; name: string };
}

interface IUser {
  user_id: string;
  name: string;
}

export const GenerateOrders = () => {
  const [error, setError] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [newOrder, setNewOrder] = useState<IGenerateOrderInput>({
    user: { user_id: '', name: '' },
    sub_area: { sub_area_id: 0, name: '' },
  });
  const [users, setUsers] = useState<IUser[]>([]);

  // Define sub-areas
  const subAreas = [
    { sub_area_id: 1, name: 'Sub Area 1' },
    { sub_area_id: 2, name: 'Sub Area 2' },
    { sub_area_id: 3, name: 'Sub Area 3' },
    { sub_area_id: 4, name: 'Sub Area 4' },
    { sub_area_id: 5, name: 'Sub Area 5' },
  ];

  const handleCreateOrder = async () => {
    if (!newOrder.user.user_id || !newOrder.sub_area.sub_area_id) {
      setServerMessage('Please select both a user and a sub-area');
      return;
    }

    setIsLoading(true);
    try {
      const message = await createOrder(
        newOrder.user.user_id,
        newOrder.sub_area.sub_area_id
      );
      setServerMessage(JSON.stringify(message));
    } catch (error) {
      setServerMessage(
        `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    (async function () {
      try {
        setIsLoading(true);
        setError(null);
        const newUsers = await getUsers();

        if (newUsers) {
          setUsers(newUsers);
        } else {
          setError('No orders received');
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
        setError(error instanceof Error ? error.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const handleUserChange = (userId: string) => {
    const selectedUser = users.find((user) => user.user_id === userId);
    if (selectedUser) {
      setNewOrder((prev) => ({
        ...prev,
        user: { user_id: selectedUser.user_id, name: selectedUser.name },
      }));
    }
  };

  const handleSubAreaChange = (subAreaId: number) => {
    const selectedSubArea = subAreas.find(
      (area) => area.sub_area_id === subAreaId
    );
    if (selectedSubArea) {
      setNewOrder((prev) => ({
        ...prev,
        sub_area: {
          sub_area_id: selectedSubArea.sub_area_id,
          name: selectedSubArea.name,
        },
      }));
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-200 to-gray-300 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-indigo-600 tracking-wide">
          Generate Orders
        </h2>

        {isLoading && (
          <div className="p-4 bg-blue-100 rounded-lg mb-4">
            <div className="text-center text-indigo-600">Loading orders...</div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* User Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select User
              </label>
              <select
                value={newOrder.user.user_id}
                onChange={(e) => handleUserChange(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user.user_id} value={user.user_id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sub Area Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Sub Area
              </label>
              <select
                value={newOrder.sub_area.sub_area_id || ''}
                onChange={(e) => handleSubAreaChange(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a sub area</option>
                {subAreas.map((area) => (
                  <option key={area.sub_area_id} value={area.sub_area_id}>
                    {area.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          Selected Values Display
          {(newOrder.user.user_id || newOrder.sub_area.sub_area_id) && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-700 mb-2">
                Selected Options:
              </h3>
              {newOrder.user.user_id && (
                <p className="text-sm text-gray-600">
                  User: {newOrder.user.name} (ID: {newOrder.user.user_id})
                </p>
              )}
              {newOrder.sub_area.sub_area_id && (
                <p className="text-sm text-gray-600">
                  Sub Area: {newOrder.sub_area.name} (ID:{' '}
                  {newOrder.sub_area.sub_area_id})
                </p>
              )}
            </div>
          )}
          {/* Generate Button */}
          <button
            onClick={handleCreateOrder}
            disabled={
              isLoading ||
              !newOrder.user.user_id ||
              !newOrder.sub_area.sub_area_id
            }
            className="w-full hover:cursor-pointer bg-indigo-700 text-white py-3 px-6 rounded-lg font-medium hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Generating Order...' : 'Generate Order'}
          </button>
          {serverMessage && (
            <div className="border border-gray-300 rounded-lg p-4 mb-6 bg-white">
              <pre className="whitespace-pre-wrap">{serverMessage}</pre>
            </div>
          )}
          {error && (
            <div className="border border-gray-300 rounded-lg p-4 mb-6 bg-white">
              <pre className="whitespace-pre-wrap">{error}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
