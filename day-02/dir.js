import fs from 'fs/promises'

const makeDir = async (path) => {
    try {
        await fs.mkdir(path);
        console.log("Directory created successfully");
    } catch (error) {
        console.log("unable to create ");

    }
}
const readDir = async(path)=>{
    try {
        const data = await fs.readDir(path, "utf-8");
        console.log(await fs.readDir(path));
        console.log(data);
    } catch (error) {
        console.log("unable to read ");
    }
}
const removeDir = async(path)=>{
    try {
        await fs.rmdir(path);
        console.log("Removed successfully");
    }catch (error) {
        console.log("unable to remove ");
    }
}
readDir("../day_01");
removeDir("../day_03");