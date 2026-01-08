import Header from './components/header'
import Entry from './components/entry'
import react from './assets/react.svg'
import data from './data.js'
import A1 from './assets/A1.jpg'




export default function App()
{
  const newdata = data.map((x)=>{
return(
  
    <Entry 
    key={x.id}
   object= {x}/>
)
}
)
  return(
     <div>
      <Header/>
      
      {newdata}</div>
   
  )
}
