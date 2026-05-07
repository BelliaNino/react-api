const API_URL = 'https://lanciweb.github.io/demo/api/actresses/'



export default function AppCard(){

const fetchAttrici = () => {
    fetch(API_URL)
      .then(response => {
        return response.json();
      })
      .then(json => {
        console.log(json);  
      })
      .catch(error => {
        console.log(error);
      })
  };

  const clickHandler = () => {
    fetchAttrici()
    
  }



  return (
    <>
      <button onClick={clickHandler}>DL</button>
    </>
  )

}