
//list and setList come from a useState

import {  useState } from "react";
import type { DBlist, Ilist } from "../../interfaces";
import {  useNavigate } from "react-router";
import { Loader } from "../../components/Loader/Loader";


interface PremiumComponentsProps {
  list: Ilist[]; // Replace 'any' with your actual type
  setList: React.Dispatch<React.SetStateAction<Ilist[]>>;
}


export const PremiumComponents: React.FC<PremiumComponentsProps> = ({ 
  list, 
  setList 
}) => {
  const [serverMessage,setServerMessage]=useState("")
  const [isLoading,setIsLoading]=useState(false)
  const navigate=useNavigate()

  function saveActivities() {
    setIsLoading(true)
    setServerMessage("")
    fetch('/api/activities', {
      method: 'POST',
      body: JSON.stringify({ newActivities:list }),
      headers: {
      'Content-Type': 'application/json',
      // Add authentication headers if needed:
      // 'Authorization': `Bearer ${token}`
    },
    })
    .then(res => {
      if(res.status===401||res.status==403){
        window.location.href='/auth'
      }      
      console.log(res)
      return res.json()
    })
    .then(data => {
      setServerMessage(data.message);
    })
    .catch(error => {
      setServerMessage('Error saving activities')
      console.error('Error fetching activities:', error);
    })
    .finally(()=>{
      setIsLoading(false)
    })
  }

  const fetchActivities=()=>{
    setIsLoading(true)
    setServerMessage("")
    fetch('/api/activities', {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      // Add authentication headers if needed:
      // 'Authorization': `Bearer ${token}`
      },
    })
    .then(res => {
      if(res.status===401||res.status==403){
        window.location.href='/auth'
      }      
      return res.json()
    })
    .then(data => {
      console.log(data)

      const transformedData: Ilist[] = data.activities.map((dbItem: DBlist) => ({
        description: dbItem.description,
        location: dbItem.location,
        startedAt: dbItem.started_at ? new Date(dbItem.started_at) : null,
        finishedAt: dbItem.finished_at ? new Date(dbItem.finished_at) : null
      }));
      console.log(transformedData)
    
    setList(transformedData);
    setServerMessage(data.message)
    })
    .catch(error => {
      console.error(`Error fetching activities: ${error}`)
      setServerMessage('Error fetching activities ')
    })
    .finally(()=>{
      setIsLoading(false)
    })
  }
  
  function Logout (){
    setIsLoading(true)
    setServerMessage("")
    fetch('/api/login/logout', {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      // Add authentication headers if needed:
      // 'Authorization': `Bearer ${token}`
    },
    })
    .then(res => res.json())
    .then(data => {
      console.log(data)
      setServerMessage(data.message)
      localStorage.setItem('list', "");
      localStorage.setItem('name', "");
      if(data.ok==true){
        navigate("/")
      }

    })
    .catch(error => {
      console.error(`We couldn't close the session: ${error}`)
      setServerMessage("We couldn't close the session")
    })
    .finally(()=>{
      setIsLoading(false)
    })

  }
return (
  <div className="flex  flex-col m-10 rounded-2xl items-center justify-center bg-gradient-to-b from-gray-900 to-black text-center p-8">
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
      ✨ Premium components ✨
    </h2>

    <div className="flex flex-col md:flex-row space-x-6 gap-4">
      <button
        onClick={saveActivities}
        disabled={isLoading}
        className="px-6 py-3 rounded-2xl font-semibold text-black bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 shadow-lg hover:shadow-yellow-500/40 transition transform hover:-translate-y-1 hover:scale-105"
      >{isLoading?<Loader/>:`Save activities`}
      </button>

      <button
        onClick={fetchActivities}
        disabled={isLoading}
        className="px-6 py-3 rounded-2xl font-semibold text-black bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 shadow-lg hover:shadow-yellow-500/40 transition transform hover:-translate-y-1 hover:scale-105"
      >{isLoading?<Loader/>:`Fetch activities`}
      </button>
      <button
        onClick={Logout}
        disabled={isLoading}
        className="px-6 py-3 rounded-2xl font-semibold text-black bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 shadow-lg hover:shadow-yellow-500/40 transition transform hover:-translate-y-1 hover:scale-105"
      >
        Log out
      </button>

      </div>
      <span
      className="text-white bg-black"
      >{isLoading?<Loader/>:
        serverMessage}</span>
  </div>
);

}
