
const API_KEY = "32ca9070"

async function movie() {


    console.trace("Quem chamou movie()?")
    var res = document.getElementById("resultados")
    const ids = [
        "tt32558705", // 1. Jogos Vorazes: Amanhecer na Colheita (2026)
        "tt33764258", // 2. A Odisseia (2026)
        "tt38213251", // 3. No Coração de Nashville / Heartland (2026)
        "tt35538033", // 4. Resident Evil (2026)
        "tt11995650", // 5. Eu Sou o Rocky / I Play Rocky (2026)
        "tt27847051", // 6. O Agente Secreto (2025)
        "tt1312221",  // 7. Frankenstein (2025)
        "tt28607951", // 8. Anora (2024)
        "tt14961016", // 9. Ainda Estou Aqui (2024)
        "tt15239678", // 10. Duna: Parte Dois (2024)
        "tt15398776", // 11. Oppenheimer (2023)
        "tt1745960",  // 12. Top Gun: Maverick (2022)
        "tt4154796",  // 13. Vingadores: Ultimato (2019)
        "tt6751668",  // 14. Parasita (2019)
        "tt4633694",  // 15. Homem-Aranha no Aranhaverso (2018)
        "tt0816692",  // 16. Interestelar (2014)
        "tt0993846",  // 17. O Lobo de Wall Street (2013)
        "tt0468569",  // 18. Batman: O Cavaleiro das Trevas (2008)
        "tt0167260",  // 19. O Senhor dos Anéis: O Retorno do Rei (2003)
        "tt0111161"   // 20. Um Sonho de Liberdade (1994)
    ]

    try {
        for(const id of ids) {
            let resposta = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)

            if(!resposta.ok) {
                throw new Error("Erro ao encontrar o filme")
            }

            let dado = await resposta.json()

            if (dado.Response === "False") {
                console.log("Filme não encontrado:", id)
                continue
            }

            console.log(dado)

            
                let filme = document.createElement("div")
                filme.className = "filmemn"
                let img = document.createElement("img")
                img.src = dado.Poster;
                img.onerror = () => {
                    img.src = "../images/notfoundm.jfif"
                }
                
                img.className = "imfilm";
                let h2 = document.createElement("h2")
                h2.innerText = `${dado.Title}(${dado.Year})`
                

                filme.appendChild(img)
                filme.appendChild(h2)
                

                res.appendChild(filme)

                filme.addEventListener("click", () => {
                    window.location.href = `detalhes.html?id=${dado.imdbID}`
                })

            
        }

        
        let btn = document.getElementById("search")

        btn.addEventListener("click", pesquisa)

    } catch (error) {
        console.log("Erro:", error)
    }
}

movie()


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

        localStorage.setItem("filmes", JSON.stringify(filmes))
        
        console.log(resultados.map(r => r.item))

        console.log("Vou para explorar!")
        window.location.href = `explorar.html`

    } catch (error) {
        console.log("Erro: ", error)
    }
}
