import SearchBar from "../components/searchBar";
import "../../../styles/user/userSearch.css"

const HomePage = () => {
    return (
        <div className="user-home-page">
            <p className="user-home-title">Animate a vivir una aventura</p>
            <div className="user-home-container">
                <SearchBar />
            </div>
        </div>
    );
}

export default  HomePage;