import React from 'react';
import './App.css';
import HomeScreen from './Screens/HomeScreen';

import {BrowserRouter,Routes,Route} from "react-router-dom";
import CoinGraph from './Screens/CoinGraph';


function App() {
  return (
      <BrowserRouter>
         <Routes>
             <Route path='/' element={<HomeScreen/>}/>
             <Route path='/Coin' element={<CoinGraph/>}/>
             <Route path='/Coin/:id' element={<CoinGraph/>}/>
         </Routes>
      </BrowserRouter>
  );
}

export default App;
