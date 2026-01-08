import react from '../assets/react.svg'
import A1 from '../assets/A1.jpg'
export default function Entry(props)
{
    return(
        <article className="journal-entry">
            <div className="main-image-container">
            {props.object.img1 && <img className="main-image" src={props.object.img1} alt="japan"/>}
            </div>
            <div>
            <div className ="heading">
               <img className="marker" src={A1} alt ="marker"/> 
               {props.object.location && <span>{props.object.location}</span>}
               {props.object.link && <a href= {props.object.link.src} alt={props.object.link.alt}> View on maps </a> }
            </div>
            {props.object.a && <h2>{props.object.a}</h2>}
            {props.object.b && <p>{props.object.b}</p>}
            </div>
            
        </article>
        
    )
}