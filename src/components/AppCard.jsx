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
                <div key={a.name} className="card mb-3" style={{ maxWidth: "540px" }}>
                <div className="row g-0">
                    <div className="col-md-4">
                        <img src={a.image} className="img-fluid rounded-start" alt={a.name} />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{a.name}</h5>
                            <p className="card-text">{a.birth_year} {a.death_year} {a.nationality}</p>
                            <p className="card-text">{a.biography}</p>
                            <ul className="card-text">
                                
                                    {a.awards.map((award, i) => <li key={i}>{award}</li>)}
                            
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            ))}

            
        </>
    )
}