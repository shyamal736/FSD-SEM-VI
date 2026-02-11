// import fs from "fs";
// const filestatus = async(path)=>{
//     try{
//     const stats = await fs.stat(path);
//     console.log(stats);
//     } catch (error){
//         console.log("unable to find status");
//     }
// }
// filestatus("./day_02")

import { fileStatus } from "./sevices.js";
const useFileStats = async(path)=>{
   const stats = await fileStatus(path);
   console.log(stats.size); 
   console.log(stats.isFile());
   console.log(stats.isDirectory());
}
useFileStats("./sevices.js")
// console.log(filestatus("../day-02"));