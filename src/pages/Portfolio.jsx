import { Link,  } from "react-router-dom";

function Portfolio() {
  return (
    <div className="min-vh-100 py-5 portfolio-page">
      <div className="container">
        
        <div className="row justify-content-center">
          <div className="col">

            {/* Header Section */}
            <div className="text-center mb-5">
              <h1 className="display-4 fw-bold mb-4">Portfolio</h1>
              <p className="lead shadow-sm">Webseiten & digitale Lösungen</p>
            </div>

            {/* Carousel Section */}
            <div className="card mb-5">
              <div className="card-body p-4">

                <h2 className="card-title mb-4">Projekte</h2>

               <div id="carouselExampleCaptions" className="carousel slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#portfolioCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#portfolioCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#portfolioCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="webseite.png" className="d-block w-100 portfolio-carousel-img" alt="Projekt 1"/>
      <div className="carousel-caption d-none d-md-block">
        <h5>Moderne Webseiten</h5>
        <p>Erstellung von Modernen webseiten mit KI</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src="Bilderbearbeiten.png" className="d-block w-100 portfolio-carousel-img" alt="Projekt 2"/>
      <div class="carousel-caption d-none d-md-block">
        <h5>Bilder und Videos </h5>
        <p>Erstellung von Bilder und Videos mit moderner KI</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src="/Automatisierungsflussinn8n.png" className="d-block w-100 portfolio-carousel-img" alt="Projekt 3"/>
      <div className="carousel-caption d-none d-md-block">
        <h5>Automatisierungen</h5>
        <p>Process Automatisierung mit N8n, Make.com & Zapier </p>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
              </div>
            </div>

            {/* Grid Section */}
            <div className="card mb-4">
              <div className="card-body p-4">
                <h2 className="card-title mb-4">Weitere Arbeiten</h2>

                <div className="row g-4">

                  <div className="col-md-4">
                    <div className="portfolio-card-item">
                      <img
                        src="Adidasshoes.jpeg"
                        className="img-fluid rounded"
                        alt="Onepager"
                      />
                      <h5 className="mt-3">Product Design</h5>
                      <p className="card-text">
                        Designe Produkte für deine Webseite.
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="portfolio-card-item">
                      <img
                        src="ibrahimpicture.jpeg"
                        className="img-fluid rounded"
                        alt="Agency Website"
                      />
                      <h5 className="mt-3">Protät Bilder</h5>
                      <p className="card-text">
                        Erstelle Porträt bilder.
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="portfolio-card-item">
                      <img
                        src="KIbild.png"
                        className="img-fluid rounded"
                        alt="Personal Portfolio"
                      />
                      <h5 className="mt-3">bilder und Videos Schneiden</h5>
                      <p className="card-text">
                        Lasse deine Bilder Retouchieren und dein Videos schneiden.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
            <div className="text-center mt-5">
  <Link 
    to="/Contacts" 
    className="btn btn-info btn-lg px-5 shadow-sm glow-btn"
  >
    Kontaktiere uns
  </Link>
</div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
