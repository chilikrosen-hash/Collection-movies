import { question as input } from "readline-sync"
import { createNewMovie,deleteMovie,showAllMovies,showById,showByName,updateRate,sortByGenre,showStatistics} from "./movie.service.js"



async function showMenu(){
console.log(
`==============================
Movie Collection Manager
==============================
1. Show all movies
2. Show by id
3 Create new movie
4. Delete movie
5. Update rate
6 Search by name
7. Sort by genre
8. Show statistics
9. Exit`
)
}


async function main(){
    let exit = false
    while(! exit){
    showMenu()
    let userInput = input()
    if (userInput ==9){
        exit = true
    }
    else if (userInput == 1){
       await showAllMovies()
    }
    else if (userInput == 2){
        let id = input("please enter id:\n") 
       await showById(id)
    }
    else if (userInput == 4){
       let id = input("please enter id:\n") 
       await deleteMovie(id)
    }
    else if (userInput == 3){
       await createNewMovie()
    }
    else if (userInput == 5){
    let id = input("please enter id:\n") 
       await updateRate(id)
    }
    else if (userInput == 6){
    let name = input("please enter name:\n") 
       await showByName(name)
    }
    else if (userInput == 7){
    let genre = input("please enter genre:\n") 
       await sortByGenre(genre)
    }
    else if (userInput == 8){
    await showStatistics()
    }
    }
}

main()