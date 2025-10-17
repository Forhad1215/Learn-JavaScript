const prompt = require("prompt-sync")()
const name=prompt ("Hello.What is your name? ")
console.log("Hello",name)
const play=prompt("Do you want to play game? ")
if(play.toLowerCase()==="yes"){
    console.log("Great. Let's play. :) ")
    console.log("It is a Forest adventure. ")
    let path = prompt("You wake up in a dense forest. Go left toward the river or right into the dark woods? ")
    if(path.toLowerCase()==="left"){
        console.log("A sound of running water comes from the left. There is a pit infront of you.")
        let path = prompt("Go left toward the water or straight?")
        if(path.toLowerCase()==="left"){
            console.log("You reach a river. ")
            let path = prompt("Cross the bridge or Sweem. ")
            if(path.toLowerCase()==="cross"){
                console.log("You are in halfway but a plank breaks. ")
                let path= prompt("Jump or carefully Crawl. ")
                if(path.toLowerCase()==="jump"){
                    console.log("You finally reach other side of river. You got treasures. And then you return home. Game Finished.....")
                }
                else{
                    console.log("You got to the other side. But its already get dark. Now you found treasures. but you dont know how to survive another night. ")
                }
            }
            else{
                console.log("Lose your map, but survive. ")
                console.log("After a long sweem you reach other side. And found the tresure. But you lost the map you dont know how to go back home. Game Over>>>>>>")
            }
        }
        else{
            console.log("You fall into pit. GAME OVER....")
        }
    }
    else{
        console.log("Dark cave find strange bones, then you are walking inside. You want to stop but you can't. Then there is a monstar..... no its a bear. YOU KNOW YOU ARE FINISHED......")

    }


}
else if(play.toLowerCase()==="no"){
    console.log("Oh! ok bye :( ")
}
else{
    console.log("Invalid. '' ")
}