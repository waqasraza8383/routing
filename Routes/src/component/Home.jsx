
import { useNavigate } from "react-router-dom"
function Home(){
    const navigate=useNavigate();
    function gotoabout(){
        navigate('/login')
    }
    return(
        <>
        <h1>This is the Home page </h1>
         <button onClick={gotoabout}>Click Me</button>
        </>
    )
}

export default Home