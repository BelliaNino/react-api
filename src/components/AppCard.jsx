import { useState } from "react"

const API_URL = 'https://lanciweb.github.io/demo/api/actresses/'

export default function AppCard() {

  const [attrici, setAttrici] = useState([])   

  const fetchAttrici = () => {
    fetch(API_URL)
      .then(response => response.json())
      .then(json => {
        console.log(json)
        setAttrici(json)                        
      })
      .catch(error => console.log(error))
  }

  const clickHandler = () => {
    fetchAttrici()
  }

  return (
    <>
      <button onClick={clickHandler}>Mostra Lista Attrici</button>

      {attrici.map(a => (             
        <div key={a.id}>
          <img src={a.image} alt={a.name} width={100} />
          <h3>{a.name}</h3>
          <p>{a.birth_year} { a.death_year} · {a.nationality}</p>
          <p>{a.biography}</p>
          <ul>
            {a.awards.map((award, i) => <li key={i}>{award}</li>)}
          </ul>
        </div>
      ))}
    </>
  )
}