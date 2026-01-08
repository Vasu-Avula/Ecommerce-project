import A1 from '../assets/chefimg.jpg'
import React from 'react'
import  A from '../assets/chefimg.jpg'
import  B from '../assets/react.svg'
import Star from'./Star'
export default function Contact()
{
   let [info,setInfo]= React.useState([])
   
   function handleAction(event)
   {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const contactd ={
        firstname: formData.get("firstname"),
        lastname: formData.get("lastname"),
        phoneno: formData.get("phoneno"),
        isfavorite: false,

    } 
    setInfo(prevContact=>[...prevContact,contactd])
    event.currentTarget.reset()
    
    } 
    function star(index)
    {   
        setInfo(prevContact => prevContact.map((a,i)=>
        i===index
        ?{...a,isfavorite: !a.isfavorite}
        :a
        ));
    }
    
    let details = info.map((c, index) => {
        let starIcon = c.isfavorite ? A : B

        return(
        
        <p className="details" key={index}>
            <ul>{c.firstname}</ul>
            <ul>{c.lastname}</ul>
            <ul>{c.phoneno}</ul>
             <button onClick={()=>star(index)}>
                <img src={starIcon} width="40px"/>
            </button>
        </p>
    )})
    let [total,setTotal] = React.useState(10)
    function hello()
    {
        setTotal(prevTotal=>prevTotal*10)
    }
   
   

    return(
        <>
        
        <form onSubmit={handleAction} >
            <input 
            placeholder="FirstName"
            name ='firstname'
            
            />
             <input 
            placeholder="LastName"
            name ='lastname'
            />
             <input 
            placeholder="PhoneNO"
            name ='phoneno'
            />
           
            <button>Save</button>
        </form>
        <div >
        {details}
        </div>
        <Star method={hello}/>
        {total}
        </>
        
        
    )
}