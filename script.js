const sans = ["Canc", 34, "Snowdin", "122cm"]
console.log(sans)

sans.unshift("Hi")
console.log(sans)

sans.push("Comic")
console.log(sans)

// удалил все кроме 1 двух
sans.splice(2)
console.log(sans)

console.log(sans.length)


const Maf = ["Maffet", 25, "Hotland", "155cm"]
console.log(Maf)

Maf.pop()
console.log(Maf)

Maf.shift()
console.log(Maf)

Maf.push("cake")
console.log(Maf)

Maf.unshift("spider")
console.log(Maf)

console.log(Maf.indexOf("spider"))



const asgor = ["Asgor", 56, "goat", "king", "New Home"]
console.log(asgor)

asgor.push("divorced")
console.log(asgor)

asgor.unshift("monster")
console.log(asgor)

console.log(asgor.length)



const tori = ["mom for character", "Toriel", 50, "goat", "ex queen", "ex Asgor"]
console.log(tori)

tori.pop()
console.log(tori)

tori.shift()
console.log(tori)

console.log(tori.length)

console.log(tori.indexOf(50))

tori.splice(1)
console.log(tori)