import { Link,  } from "react-router-dom";
function Home() {
  
    return (
      <div className="min-vh-100 py-5 d-flex align-items-center">
        <div className="container">
          <div className="text-center mt-5 pt-4">

              <p className="home-subtitle mb-5">
            Moderne Webseiten, Automatisierungen und KI-gestützte Lösungen für Ihr Unternehmen.
          </p>
  <Link 
    to="/About" 
    className="btn btn-info btn-lg px-5 shadow-sm glow-btn"
  >
    Entdecke uns
  </Link>
</div>
        </div> 
      </div>
    );
  }
  export default Home;