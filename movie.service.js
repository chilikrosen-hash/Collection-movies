import { getFromJson ,writeToJson} from "./file.service.js"
import { getRank,getYear,getStr } from "./validator.js"


async function showAllMovies(){
    const data = await getFromJson("movies.json")
    let number = 0
    for(const i of data){
        number++
        console.log(`${number}.${i.title}`);   
    }  
}

async function showById(id) {
    const data = await getFromJson(`movies.json`)
    const result = data.find((data) => data.id == id)
    if(result)console.log(result);
    else console.log("Error: id not found")   
}


function newId(data){
let maxId = 0;
for(let i of data){if(i.id > maxId)maxId = i.id}
maxId++
return maxId
}


async function createNewMovie(){
    const oldData = await getFromJson("movies.json")
    const newData = {
    id : newId(oldData),
    title : getStr("please enter title\n"),
    genre : getStr("please enter genre\n"),
    year : getYear(),
    rating : getRank()
}
    oldData.push(newData)
    await writeToJson("movies.json",oldData)
}
async function deleteMovie(id){
    const oldData = await getFromJson("movies.json")    
    const newData = oldData.filter((data) => data.id != id)
    if (newData){
    await writeToJson("movies.json",newData)}
    else console.log("Error: id not found")
}

async function updateRate(id) {
    const data = await getFromJson("movies.json")
    for(let d of data){
        if(d.id == id){
            d.rating = getRank()
        }
    }    
    await writeToJson("movies.json",data)
    
}

async function showByName(name) {
    const data = await getFromJson(`movies.json`)
    const result = data.filter((data) => data.title.toLowerCase() === name.toLowerCase())
    if(result.length > 0)console.log(result);
    else console.log("Error: name not found")   
}

async function sortByGenre(genre){
    const data = await getFromJson(`movies.json`)
    const result = data.filter((data) => data.genre.toLowerCase() === genre.toLowerCase())
    if(result.length > 0)console.log(result);
    else console.log("Error: genre not found")   
}


function maxRank(data){
let max = 0
let name;
for(let d of data){if (d.rating > max) max = d.rating ; name = d.title}
return name
}

async function showStatistics(){
    const data = await getFromJson(`movies.json`)
    const lenData = data.length
    const countRate = data.reduce((count,corrent) => count+corrent.rating,0)
    const rateAverage = countRate/lenData
    console.log(`
======Statistics======
Sum movies: ${lenData} 
Average: ${rateAverage}
Movie max rank: ${maxRank(data)}


        `)
}


export{showAllMovies,deleteMovie,createNewMovie,showById,updateRate,showByName,sortByGenre,showStatistics}