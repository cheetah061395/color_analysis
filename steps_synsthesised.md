<!-- //data
- seasons Object -> name & colors


const seasons {

    winter-dark {
        name: "Winter Dark" 
        colors: {
            [0, 1, 2], 
            [3, 4, 5], 
            [6,8, 9]}, 


    winter-bright {
        name: "winter bright"
        colors: {
            [0, 1, 2], 
            [3, 4, 5], 
            [6,8, 9]}, 
        }, 


    summer-bright {
        name: "summer bright"
        colors: {
            [0, 1, 2], 
            [3, 4, 5], 
            [6,8, 9]}, 
        }

     }

} -->



//***action on single image
- colorDistance() -> loop through colors array, find smallest distance to color (1 color, item)


- findClosestSeason() -> uses ColorDistance() -> findProduct

productList = findProduct() #list products 
colorDistance = colorDistance() #distance btw 2 colors
colorSeasons = colorSeasons() #list color seasons
extractItemCOlor = extractItemColor()


for (const item in productList):
    

const min = infinity 
const distsance = colorSeasons(const, item)

- createBage() -> init() loop thorough findProducts 
- [X]extract dominant color

//***LIST products
- [X] findProducts() -> LIST get all products on page that matches key word "shirt", "pant", etc. 

//***orchestrator - action, on all images on page 


- init() #findProduct + #analyzeImage 

















