import { Link, useNavigate } from "react-router-dom";
 

export const Nav = () => {
const navigate = useNavigate();

return(
<nav>
      <div>

        {/* Navigation Links */}
        <div>
          <Link to="/" > 
           first
          </Link>
           <Link to="secondpage" > 
           second
          </Link>
          <Link to="questionere">
          questionere
          </Link>
          <Link to="finalpage">
          finalpage
          </Link>
            
        
        </div>

      </div>
    </nav>
)







}