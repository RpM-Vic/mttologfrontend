import { useState } from "react";
import BasePage from "./BasePage";
import { PremiumComponents } from "./PremiumComponents";
import type { Ilist } from "../../interfaces";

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

export const PremiumPage = () => {
    const [list, setList] = useState<Ilist[]>(defaultTasks)
  return(<>
    <BasePage list={list} setList={setList}>
      <PremiumComponents list={list} setList={setList} />
    </BasePage>
  </>);
}
