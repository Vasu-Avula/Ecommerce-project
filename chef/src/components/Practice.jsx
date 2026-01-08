import React from 'react'
export default function Practice(props)
{
    let [messages,setMessages] = React.useState(['a','b','5'])
        

    return(

        <>
        
            {messages.length ===0? <p>Message</p> :
            (messages.length>1? <p> You have {messages.length} Messages</p> : <p>Only one Message</p> )}
        
        </>
    )
}
