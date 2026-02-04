import "../css/MovieCard.css"
function MovieCard({movie}){
    function onfvrtclick(){
        alert("Clicked");
    }
 return (
    
    <div className="movie-card">
        <div className="movie-poster">
        <img src={`https://images.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        <div className="movie-overlay">
            <button className="favorite-btn" onClick={onfvrtclick}>❤️</button>
        </div>
    </div> 
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>
        </div>

    </div>
 );
}
export default MovieCard