import type { Ilist } from "../../interfaces";

interface StatsFooterProps{
  list:Ilist[]
}

export const StatsFooter: React.FC<StatsFooterProps> = ({list}) => {
  return (
    <div className="mt-6 grid grid-cols-3 gap-4">
      <div className="bg-white rounded-lg p-4 shadow-md">
        <div className="text-2xl font-bold text-blue-600">{list.length}</div>
        <div className="text-sm text-gray-600">Total Activities</div>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-md">
        <div className="text-2xl font-bold text-green-600">
          {list.filter((item) => item.finishedAt).length}
        </div>
        <div className="text-sm text-gray-600">Completed</div>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-md">
        <div className="text-2xl font-bold text-orange-600">
          {list.filter((item) => !item.finishedAt).length}
        </div>
        <div className="text-sm text-gray-600">In Progress</div>
      </div>
    </div>
  );
};
