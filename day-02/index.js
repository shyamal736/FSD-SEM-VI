// import fs from 'fs';
// const writefilesync = (path,data)=>{
//     fs.writefilesync(path,data);
// }
// writefilesync("./example.txt","this is the data written through sync fun:'writefilesync'")
// console.log(typeof fs);
// import fs from 'fs';
// const writefilesync =(path, data)=> {
//     try{
//         fs.writeFileSync(path,data);
//         console.log("file has been created successfully");
//     }catch(error){
//         console.log("some error occured...");
//     }
// }
// const readFileSync = (path)=> {
//     try{
//         const data =fs.readFileSync(path,"utf-8");
//         console.log(data)
//     }
// }
import fs from 'fs';
const writefileSync = (path, data) =>{
    try{
        fs.writeFileSync(path,data);
        console.log("file has been created sucessfully");

    }catch(error){
        console.log("Some Error occured...");
    }
}
const readFileSync = (path) =>{
    try{
        const data = fs.readFileSync(path,"utf-8");
        console.log(data);
    }catch(error){
        console.log("Some Error occured...")
    }
}
const appendFileSync = (path,data) =>{
    try{
        fs.appendFileSync(path, data);
        console.log("File has been appaende sucessfully");
    }catch(error){
        console.log("Some Error Occured...");
    }
}
writefileSync("test.txt", "Hello World\n");
appendFileSync("test.txt", "This is appended text\n");
readFileSync("test.txt");