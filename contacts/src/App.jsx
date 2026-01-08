import A1 from './assets/A1.jpg'
import react from './assets/react.svg'
import Contact from './contact.jsx'
import Con from './contact.jsx'
export default function App()
{
  return(
    <>
    <div className="contacts">
      <Contact
      img={A1}
      name = "Vasu"
      phone = '901-687-8227'
      email ="123@gmail.com"
      />
      <Contact
      img={react}
      name ="React"
      phone="901271933"
      email="react.com"
      />
      </div>
      
      
    
    </>
  )
}