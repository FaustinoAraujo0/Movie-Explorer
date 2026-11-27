const API_KEY = "32ca9070"

let btn = document.getElementById("search")

if (localStorage.getItem("cont") === null) {
    localStorage.setItem("cont", "0")
}

btn.addEventListener("click", pesquisa)
var filmes = JSON.parse(localStorage.getItem("filmes")) || []
let res = document.getElementById("resultado")

console.log(filmes)

let cont = Number(localStorage.getItem("cont"))

if (filmes !== null && cont === 0) {
    executor()
} else {
    carr()
}

function executor() {

    res.innerHTML = ""

    filmes.forEach(film => {

    let filme = document.createElement("div")

    filme.className = "filmemn"

    let img = document.createElement("img")
    img.src = film.Poster;

    img.onerror = () => {

        img.src = "../images/notfoundm.jfif"

    }
            
    img.className = "imfilm";
    let h2 = document.createElement("h2")

    h2.innerText = `${film.Title}(${film.Year})`
            

    filme.appendChild(img)
    filme.appendChild(h2)
            

    res.appendChild(filme)

    filme.addEventListener("click", () => {
        window.location.href = `detalhes.html?id=${film.imdbID}`
    })
})
localStorage.setItem("cont", "1")
}


async function pesquisa() {
    try {
        let pes = document.getElementById("ipesquisa").value

        pes = pes.toLowerCase().trim()

        if (!pes) return

        let resposta = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(pes)}`)

        if (!resposta.ok) {
            throw new Error("Erro ao encontrar o filme")
        }

        let dados = await resposta.json()

        if (dados.Response === "False") {
            console.log("Nenhum filme encontrado")
            return
        }

        const fuse = new Fuse(dados.Search, {
            keys: ["Title"],
            threshold: 0.4,
            ignoreLocation: true
        })

        var resultados = fuse.search(pes)

        var filmes = resultados.map(r => r.item)

        localStorage.removeItem("filmes")

        localStorage.setItem("filmes", JSON.stringify(filmes))
        
        console.log(resultados.map(r => r.item))

        console.log("Vou para explorar!")

        executor()
        

    } catch (error) {
        console.log("Erro: ", error)
    }
}

async function carr() {
       try {
            const ids = [
                // Primeiros 10
                "tt0816692", // Interstellar
                "tt1375666", // Inception
                "tt4633694", // Spider-Man: Into the Spider-Verse
                "tt2380307", // Coco
                "tt0910970", // WALL-E
                "tt0088763", // Back to the Future
                "tt0107290", // Jurassic Park
                "tt0848228", // The Avengers
                "tt0441773", // Kung Fu Panda
                "tt3659388", // The Martian

                // Mais 10
                "tt0133093", // The Matrix
                "tt0468569", // The Dark Knight
                "tt0120737", // The Lord of the Rings
                "tt0167260", // The Lord of the Rings: The Return of the King
                "tt0245429", // Spirited Away
                "tt4154796", // Avengers: Endgame
                "tt1392170", // The Hunger Games
                "tt0120815", // Saving Private Ryan
                "tt0110912", // Pulp Fiction
                "tt1345836"  // The Dark Knight Rises
            ]

            for(const id of ids) {
                let nfilme = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)

                if(!nfilme.ok) {
                    throw new Error("Erro ao encontrar o filme")
                }

                let film = await nfilme.json()

                let filme = document.createElement("div")

                filme.className = "filmemn"

                let img = document.createElement("img")
                img.src = film.Poster;

                img.onerror = () => {

                    img.src = "../images/notfoundm.jfif"

                }
                        
                img.className = "imfilm";
                let h2 = document.createElement("h2")

                h2.innerText = `${film.Title}(${film.Year})`
                        

                filme.appendChild(img)
                filme.appendChild(h2)
                        

                res.appendChild(filme)

                filme.addEventListener("click", () => {
                    window.location.href = `detalhes.html?id=${film.imdbID}`
                })


            }
       } catch (error) {
            console.log("Erro: ", error)
       }
}
