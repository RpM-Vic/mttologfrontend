import { useEffect } from 'react'
import type { Ilist } from '../../interfaces';
import { ResumeTable } from './resumeTable/ResumeTable';
import { EditableTable } from './EditableTable';
import { Fish } from '../../components/Fish/Fish';
import { Header } from './Header';
import { StatsFooter } from './StatsFooter';

interface BasePageProps {
  children?: React.ReactNode;
  list:Ilist[]
  setList:React.Dispatch<React.SetStateAction<Ilist[]>>
  // other common props
}

const BasePage: React.FC<BasePageProps> = ({ children, list, setList}) => {

  useEffect(()=>{
    localStorage.setItem('list', JSON.stringify(list));
  },
  [list])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">

      <Fish/>
      <div className="max-w-6xl mx-auto">
        <Header setList={setList}/>

        {/* Table Container */}
        <EditableTable list={list} setList={setList}/>

        {/* Stats Footer */}
        <StatsFooter list={list}/>



      </div>
      {children}

      <ResumeTable list={list}/>
    </div>
  );
}

export default BasePage