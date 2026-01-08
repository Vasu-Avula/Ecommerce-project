import Img1 from '../assets/chefimg.jpg'
export default function Header() {
    return (

        <header>
            <div className="header-box">
            <img className="img1" src = {Img1}/>
            <h3> Recipe </h3>
            </div>
        </header>
        
    )
}