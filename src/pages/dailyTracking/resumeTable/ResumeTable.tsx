import type { Ilist } from "../../../interfaces";
import { HeadTable } from "./HeadTable";

interface ResumeTableProps{
  list:Ilist[]
}

export const ResumeTable: React.FC<ResumeTableProps> = ({list}) => {
  const getNameFromStorage = () => {
    try {
      const storedName = localStorage.getItem('name');
      if (!storedName) return "";
      const parsedName = JSON.parse(storedName);
      return parsedName || "";
    } catch (error) {
      console.error("Error parsing name from localStorage:", error);
      return "";
    }
  };

  const initialName = getNameFromStorage();
  const formatHours = (date: Date | null): string => {
    if (!date) return "-";
    const hours = (date.getHours()).toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };
  const formatDate = (date: Date | null): string => {
    if (!date) return "-";
    return date.toLocaleDateString('en-GB'); // Formats as DD/MM/YYYY
  };
  
  const calculateDuration = (start: Date | null, end: Date | null): string => {
    if (!start || !end) return '-';
    
    const durationMs = end.getTime() - start.getTime();
    const durationMinutes = Math.round(durationMs / 60000);
    
    return `${durationMinutes}`;
  };

  const calculateSwitch = (date: Date | null): number => {
    if (!date) {
      return 1; // Default value when date is null
    }
    
    const hour = date.getHours();
    const minutes = date.getMinutes();
    
    // Convert time to decimal for easier comparison (e.g., 14:30 becomes 14.5)
    const timeInHours = hour + minutes / 60;
    
    if (timeInHours >= 6 && timeInHours < 14) {
      return 1;
    } else if (timeInHours >= 14 && timeInHours < 22) {
      return 2;
    } else {
      return 3; // Covers 22:00-06:00 (including overnight)
    }
  };
  
  const lineCalculator = (location: string): string => {
    const locationLower = location.trim().toLowerCase();

    const papaKeywords = ['tna 1', 'tna 2', 'tna 3', 'papa', 'bulk','pelado'];
    if(papaKeywords.some(keyword => locationLower.includes(keyword))){
      return "Papa" 
    }
    const tortillaKeywords=['tna 4', 'tna 5', "tortilla","cabezal","masa"];
    if(tortillaKeywords.some(keyword => locationLower.includes(keyword))){
      return "Tortilla" 
    }
    const extruidoKeywords=['tna 6', 'tna 7',"extru"]
    if(extruidoKeywords.some(keyword => locationLower.includes(keyword))){
      return "Extruidos" 
    }
    const pelletKeywords=['tna 8', 'tna 9','tna 10','pellet']
    if(pelletKeywords.some(keyword => locationLower.includes(keyword))){
      return "Pellet" 
    }
    else{
      return "Otro"
    }

  };

  const areaCalculator=(location:string):string=>{
    const locationLower = location.trim().toLowerCase();
    const empaqueKeywords=["tna","yamato","emplayado","bulk"]
    const freidoKeywords=["freido","cabezal","horno","condiment","extru","bin","rebanado","pelado","amasa"]

    if(empaqueKeywords.some(keyword => locationLower.includes(keyword))){
      return "Empaque" 
    }
    if(freidoKeywords.some(keyword => locationLower.includes(keyword))){
      return "Freido" 
    }
    else{
      return "Servicios G"
    }
  }
  return(
  <div className="overflow-x-auto">
    <table className="w-full text-center">
      <HeadTable/>
      <tbody className="resume-table divide-y divide-gray-200 ">
        {list.slice().reverse().map((item, i) => (
          <tr
            key={i}
            className={`transition-colors duration-150 ${
              item.finishedAt
                ? 'bg-green-50 hover:bg-green-100'
                : 'bg-white hover:bg-gray-50'
            }`}
          >
            <td className="px-4">
              <span>{initialName}</span>
            </td>
            <td className="px-4">
              <span>{calculateSwitch((item.startedAt))}</span>
            </td>
            <td className="px-4">
              <span>{formatDate(item.startedAt)}</span>
            </td>            
            {/* sap */}
            <td className="px-4">
              <span></span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              {formatHours(item.startedAt)}
            </td>
            <td className="px-4">
              <span>Operador</span>
            </td>
            <td className="px-4">
              <span>{lineCalculator(item.location)}</span>
            </td>            
            <td className="px-4">
              <span>{areaCalculator(item.location)}</span>
            </td>            
            <td className="px-4">
              <span>{item.location}</span>
            </td>
            <td className="px-4"></td>
            <td className="px-4"></td>
            <td className="px-4"></td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span
                className={`text-sm font-medium ${
                  item.finishedAt ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                {calculateDuration(item.startedAt, item.finishedAt)}
              </span>
            </td>
            <td className="px-4">Mecánica</td>            
            <td className="px-4">Definitiva</td>            
            <td className="px-4"></td>            
            <td>
              <span>{item.description}</span>
            </td>
            <td className="px-4"></td>
            <td className="px-4">Error de diseño</td>                        
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  );
};
