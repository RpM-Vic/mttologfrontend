import { useState } from "react";
import BasePage from "./BasePage";
import type { Ilist } from "../../interfaces";
import { Loader } from "../../components/Loader/Loader";

const date = new Date()
const fakeData: Ilist[] = [
  { startedAt: date, finishedAt: date, description: "Meeting with client", location: "Conference Room A" },
  { startedAt: date, finishedAt: null, description: "Code review", location: "Home Office" }
]

const getStoredTasks = (): Ilist[] => {
  if (!localStorage.list) return fakeData;
  
  try {
    const storedData = JSON.parse(localStorage.list);
    return storedData.map((item: Ilist) => ({
      ...item,
      startedAt: item.startedAt ? new Date(item.startedAt) : null,
      finishedAt: item.finishedAt ? new Date(item.finishedAt) : null
    }));
  } catch (error) {
    console.error('Error parsing stored data:', error);
    return fakeData;
  }
};

const defaultTasks: Ilist[] = getStoredTasks();

export const FreePage = () => {
  const [list, setList] = useState<Ilist[]>(defaultTasks)
  const [isLoading,setIsLoading]=useState<boolean>(false)

  const redirect  = () => {
    setIsLoading(true)


    // window.location.href='/private'
    window.location.href='/auth'
    setIsLoading(false)
  }

  return (
    <>
      <BasePage list={list} setList={setList}>
        <div className="max-w-md m-6 p-6 bg-gray-900 rounded-lg border border-gray-700 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-3">
            This is just the free page
          </h2>
          <p className="text-gray-400 mb-6">
            If you want to persist data across different devices then log in or
            create an account in the button below
          </p>
          <button
            onClick={redirect}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-md transition-colors duration-200 border border-indigo-500/30 cursor-pointer"
          >
            {isLoading?<Loader/>:"Log in"}
          </button>
        </div>
      </BasePage>
    </>
  );
}
