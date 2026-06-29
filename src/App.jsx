import {useState} from "react";
export default function App(){
 const [count,setCount]=useState(0);
 return (
 <div className="container">
 <h1>Ma première application</h1>
 <p>Exercice StackBlitz</p>
 <h2>{count}</h2>
 <button onClick={()=>setCount(count+1)}>Ajouter +1</button>
 <button onClick={()=>setCount(0)}>Réinitialiser</button>
 </div>);
}