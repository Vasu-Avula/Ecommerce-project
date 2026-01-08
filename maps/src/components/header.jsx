import react from'../assets/react.svg'
export default function Header()
{
    return(
        <header>
            <img src={react} alt="react icon" />
            <h1>My travel journal</h1>
        </header>
    )
}