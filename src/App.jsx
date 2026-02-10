import React from 'react';
import Header from './components/Header.jsx';
import News from './components/News.jsx';
import Footer from './components/Footer.jsx';
import './App.css';
function App(){
    return(
        <div>
            <Header/>
            <News/>
            <Footer/>
        </div>
    );
}
export default App;