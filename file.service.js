import fs from "fs/promises"

async function getFromJson(path) {
    try{
    const data = await fs.readFile(path,"utf8")
    const result = JSON.parse(data)
    return result}
    catch(err){
        console.log(err)
        return []
    }
}


async function writeToJson(path,data){
    try {
    await fs.writeFile(path,JSON.stringify(data,null,2),"utf8")
    console.log('files added');
    }
    catch (err){
console.error('Error writing file:',err)
    }
}

export{getFromJson,writeToJson}
