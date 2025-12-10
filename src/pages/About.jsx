import { Link,  } from "react-router-dom";
  function About() {
    return (
      <div className="min-vh-100 py-5 about-page">
        <div className="about-container">
          <div className="row justify-content-center">
            <div className="col">
              {/* Header Section */}
              <div className="text-center mb-5">
                <h1 className="display-4  fw-bold mb-5">Über Simple Digital</h1>
                <p className="lead shadow-sm ">Innovation durch künstliche Intelligenz</p>
              </div>
  
              {/* Mission Card */}
              <div className="card about-card mb-4 ">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    
                    <h2 className="card-title">Unsere Mission</h2>
                  </div>
                  <p className="card-text">
                    Unsere Mission ist es, durch den Einsatz moderner KI-Technologien einfache, effiziente und maßgeschneiderte digitale Lösungen zu entwickeln.
Wir möchten Unternehmen dabei unterstützen, Prozesse zu automatisieren, digitale Auftritte zu verbessern und wertvolle Zeit zu sparen – damit sie sich auf das Wesentliche konzentrieren können.
                  </p>
                </div>
              </div>
  
              {/* Story Card */}
              <div className="card about-card mb-4 ">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <h2 className="card-title">Unsere Geschichte</h2>
                  </div>
                  <p className="card-text">
                    Simple Digital entstand 2026 aus der Idee heraus, komplexe digitale Prozesse für alle zugänglich zu machen.
Was als kleines Experiment begann, entwickelte sich schnell zu einem vielseitigen Projekt rund um KI-gestützte Automatisierung, moderne Webentwicklung und kreative Medienproduktion.

Heute arbeiten wir daran, innovative Technologien sinnvoll einzusetzen – mit dem Anspruch, digitale Lösungen einfacher, schneller und intelligenter zu gestalten.
                  </p>
                </div>
              </div>
  
              {/* Values Card */}
              <div className="card about-card mb-4 ">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <h2 className="card-title">Unsere Werte</h2>
                  </div>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-3 d-flex align-items-start">
                      <span className="card-text">Einfachheit vor Komplexität</span>
                    </li>
                    <li className="mb-3 d-flex align-items-start">
                      <span className="card-text">Transparenz und Vertrauenswürdigkeit</span>
                    </li>
                    <li className="mb-3 d-flex align-items-start">
                      <span className="card-text">Ständige Weiterentwicklung</span>
                    </li>
                    <li className="mb-3 d-flex align-items-start">
                      <span className="card-text">Unterstützung und Zusammenarbeit</span>
                    </li>
                    <li className="d-flex align-items-start">
                      <span className="card-text">Kreativität & technische Exzellenz</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-center mt-5">
  <Link 
    to="/portfolio" 
    className="btn btn-info btn-lg px-5 shadow-sm glow-btn"
  >
    Unsere Arbeit
  </Link>
</div>

            </div>
          </div>
        </div>
      </div>
    );
  }
  

export default About;

