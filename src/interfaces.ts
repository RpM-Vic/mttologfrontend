//My react app can map an array with these fields
//const [list, setList] = useState<Ilist[]>(defaultTasks)
export interface Ilist {
  description: string
  location: string
  startedAt: Date | null //Date Mon Sep 08 2025 04:54:53 GMT-0600 (Central Standard Time)
  finishedAt: Date | null
}

//But my database is delivering me an array with these fields
export interface DBlist{
  activity_id:string
  user_id:string
  description:string
  location:string
  started_at:string  //"2025-09-08T16:34:22.674Z"
  finished_at:string
  created_at:string
  updated_at:string
}

export interface IOrder {
  user_id: string;
  order_id: number;
  creation_date: string;
  status: "pending" | "completed";
  notes: string;
  sub_area:number
  finished_date:string
}


export interface IPreventive {
  location?: string;
  description: string;
  denomination_id?:string
  periodicity_id?:string
}
