import {Outlet} from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToHash from '../components/ScrollToHash';

export default function PublicLayout() {
    return (
        <>
        <ScrollToHash/>
        <Header/>
        <main>
            <Outlet/>
        </main>
        <Footer/>
        </>
    );
}