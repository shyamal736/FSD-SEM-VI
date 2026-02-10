import fs from "fs";
const filestatus = async(path)=>{
    try{
    const stats = await fs.stat(path);
    console.log(stats);
    } catch (error){
        console.log("unable to find status");
    }
}
filestatus("./day-02")
