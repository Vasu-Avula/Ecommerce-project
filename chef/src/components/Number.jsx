import Count from './Count'
import React from 'react'
export default function Number()
{
   let [count,setCount] = React.useState(0)

function minus()
{
    setCount(prevcount=>prevcount-1)
}
function plus()
{
    setCount(prevcount=>prevcount+1)
}
console.log("Number rendered")

return(
    <>
    <button onClick={minus}>
        -
    </button>
    <button onClick={plus}>
        +
    </button>
    <Count number={count}/>
    </>

)
}