import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import name from'./names.js'
import Na from './na.jsx'


const n =name.map((x)=>{
  return <Na firstname = {x.firstname} lastname={x.lastname}/>
})
createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <>
    {n}
    </>
  </StrictMode>
)
