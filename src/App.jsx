import { useState, useEffect } from 'react'
import s from './App.module.css'
import { api } from './api/api'
import { Card } from './components/card'

function App() {
  const [data, setData] = useState([])
  const [searchName, setSearchName] = useState("")
  const [searchPage, setSearchPage] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    api.get(`?page=${searchPage}`)
    .then(async (response) => {
      setError(false)

      const personagens = response.data.items

      const personagensCompletos = await Promise.all(
        personagens.map(async (p) => {
          const res = await api.get(`/${p.id}`)
          return res.data
        })
      )

      setData(personagensCompletos)

      personagensCompletos.forEach((x) => {
        console.log(x.name, x.transformations)
      })

    })
    .catch((error) => {
      console.error("NÃO FOI POSSÍVEL ACESSAR API", error)
      setError(true)
    })
  }, [searchPage, searchName])

  return (
    <>
      <h1 className={s.title}>Personagens do Dragon Ball (Infelizmente em espanhol)</h1>
      {error && <h2>Erro ao buscar personagens</h2>}
      <main>
        <div style={{display: "flex",flexWrap: "wrap", gap: "5px", alignItems: "center", justifyContent: "center"}}>
          <input type="text" value={searchPage} onChange={(e) => setSearchPage(e.target.value)} placeholder='1/6'/>
        </div>
     
        <div className={s.wrapCards}>
          {data.map((item, index) => {
            return(
              <div key={index}>
                <Card image={item.image} name={item.name} race={item.race} gender={item.gender} maxKi={item.maxKi} description={item.description} trans={item.transformations}
                />
              </div>
            )
          })}
        </div>
      </main>
    </>
  )
}

export default App
