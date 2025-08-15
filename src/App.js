import React, { useState } from 'react';
import Header from './components/Header';
import Introduction from './components/Introduction';
import DemoImageContainer from './components/DemoImageContainer';
import AboutTheResource from './components/AboutTheResource';
import Advertisement from './components/Advertisement';
import Recommendations from './components/Recommendations';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import './App.css';

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);



  return (
    <div className="App">
      <Header onSearchClick={() => setIsSearchOpen(true)} />
      <div className="container">
        <Introduction />
        <DemoImageContainer />
        <AboutTheResource />
        <Advertisement />
        <Recommendations />
      </div>
      <Footer />
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </div>
  );
}

export default App;
