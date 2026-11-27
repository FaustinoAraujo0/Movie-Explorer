
const parametros = new URLSearchParams(window.location.search)
const API_KEY = "32ca9070"

const id = parametros.get("id")

async function showmovie() {
    try {
        let resposta = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)

        if(!resposta.ok) {
            throw new Error("Erro ao encontrar o filme")
        }

        let main = document.getElementsByTagName("main")[0]

        let dado = await resposta.json()

        let div = document.createElement("div")
        div.id = "inf"

        let inf = document.createElement("div")
        inf.id = "informacoes"

        let img = document.createElement("img")
        img.src = dado.Poster
        img.onerror = () => {
            img.src = "../images/notfoundm.jfif"
        }

        let h1 = document.createElement("h1")
        h1.innerText = `${dado.Title}(${dado.Year})`

        let ano = document.createElement("p")
        ano.innerText = `Data de Lançamento: ${dado.Released}`
        
        let d1 = document.createElement("div")
        d1.id = "d1"

        let d = document.createElement("div")
        d.className = "avaliacao"

        let p = document.createElement("p")

        let s = document.createElement("span")
        if(dado.imdbRating !== "N/A") {
            p.innerText = `Avaliação ${dado.imdbRating}/10: `
            let avaliacao = Number(dado.imdbRating) * 10
            document.documentElement.style.setProperty("--avaliacao", `${avaliacao}%`)
    
        }else {
            p.innerText = "Avaliação: Não disponível"
            s.style.display = "none"
            d.style.height = "20px"
        }
        
        let h2 = document.createElement("h2")
        h2.innerText = "Sinopse"

        let plot = document.createElement("p")
        plot.className = "plot"
        plot.innerText = dado.Plot

        let atores = document.createElement("p")
        atores.className = "atores"
        atores.innerText = `Actores: ${dado.Actors}`

        d1.appendChild(p)
        d1.appendChild(d)

        d.appendChild(s)

        inf.appendChild(h1)
        inf.appendChild(ano)
        inf.appendChild(d1)
        inf.appendChild(h2)
        inf.appendChild(plot)
        inf.appendChild(atores)

        div.appendChild(img)
        div.appendChild(inf)

        main.appendChild(div)

        console.log(dado)

    } catch (error) {
        console.log("Erro:", error)
    }
}

showmovie()



console.log(id)