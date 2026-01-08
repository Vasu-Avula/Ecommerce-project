import A1 from './assets/A1.jpg'
export default function Contact({img,name,phone,email})
{   
    return(
        <div className="contact">
              <article className="contact-card">
               {img && <img className="main" src= {img}/>}
                {name && <h3>{name}</h3>}
                <div className="info">
                {phone && <p>{phone}</p>}
                 {email && <p>{email}</p>}
                </div>
                
              </article>
        
            </div>
    )
}


