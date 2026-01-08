export default function na({firstname,lastname})
{
    return(
         <namepara>
        {firstname && <p>Firstname:{firstname}</p>}
        {lastname && <p>Lastname:{lastname}</p>}
         </namepara>
    )
}