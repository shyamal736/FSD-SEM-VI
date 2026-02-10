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

import { filestatus } from "./services";

const usefilestatus = async (path) => {
    const stats = await filestatus(path);
    console.log(`file size: ${stats.size}`);
};

usefilestatus("../day_02");

// console.log(filestatus("../day-02"));