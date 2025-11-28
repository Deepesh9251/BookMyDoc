import Header from "../components/Header";
import SpecialityMenu from "../components/SpecialityMenu";
import TopDoctors from "../components/TopDoctors";
import Banner from "../components/Banner";

function Home(props) {
    return (
        <>
            <Header />
            <SpecialityMenu />
            <TopDoctors />
            <Banner />
        </>
    );
}

export default Home;