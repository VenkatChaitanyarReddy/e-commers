export const Carosul = () =>{
    return(
        <>
                    <div id="carouselExample" class="carousel slide">
            <div class="carousel-inner">
                <div class="carousel-item active">
                <img style = {{height:'300px'}}src="https://images.pexels.com/photos/886521/pexels-photo-886521.jpeg" class="d-block w-100" alt="..."/>
                </div>
                <div class="carousel-item">
                <img style = {{height:'300px'}}src="https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg" class="d-block w-100" alt="..."/>
                </div>
                <div class="carousel-item">
                <img style = {{height:'300px'}}src="https://images.pexels.com/photos/1250260/pexels-photo-1250260.jpeg" class="d-block w-100" alt="..."/>
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
            </div>
        </>
    )
}