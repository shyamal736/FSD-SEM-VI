import fs from "fs";

const writeFile = () => {
    try {
        fs.writeFileSync(
            "./example.txt",
            "This data is written with the help of writeFileSync."
        );
        console.log("File written successfully");
    } catch (error) {
        console.log("Error:", error);
    }
};

writeFile();

const readFileSyncFunc = () => {
    try {
        const data = fs.readFileSync("./example.txt", "utf-8");
        console.log(data);
    } catch (error) {
        console.log("Unable to read file.");
    }
};

readFileSyncFunc();

const appendFileSyncFunc = () => {
    try {
        fs.appendFileSync("./example.txt", "\nThis data is appended.");
        console.log("Data has been appended successfully");
    } catch (error) {
        console.log("Unable to append file.");
    }
};

appendFileSyncFunc();
