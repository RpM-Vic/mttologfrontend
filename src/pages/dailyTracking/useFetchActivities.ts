import type { DBlist, Ilist } from "../../interfaces";

export const fetchActivities=(
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
    setServerMessage:React.Dispatch<React.SetStateAction<string>>,
    setList: React.Dispatch<React.SetStateAction<Ilist[]>>
  )=>{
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