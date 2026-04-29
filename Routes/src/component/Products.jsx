import { Link ,Outlet} from "react-router-dom"


function Product(){

    return(
        <div>
              <Outlet/>
            <h1>This is the Laptop page of the Product</h1>
            <nav>

                <Link to='phone'>Phone</Link>
                <Link to='laptop'>Laptop</Link>

            </nav>
          
        </div>
    )
}
export default Product