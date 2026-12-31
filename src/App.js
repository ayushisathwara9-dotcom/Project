import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";

import GujaratiRings from "./Pages/Gujarati/GujaratiRings";
import GujaratiNecklaces from "./Pages/Gujarati/GujaratiNecklaces";
import GujaratiEarrings from "./Pages/Gujarati/GujaratiEarrings";
import GujaratiBangles from "./Pages/Gujarati/GujaratiBangles";
import GujaratiAnklets from "./Pages/Gujarati/GujaratiAnklets";

import RajasthaniRings from "./Pages/Rajasthani/RajasthaniRings";
import RajasthaniNecklaces from "./Pages/Rajasthani/RajasthaniNecklaces";
import RajasthaniEarrings from "./Pages/Rajasthani/RajasthaniEarrings";
import RajasthaniBangles from "./Pages/Rajasthani/RajasthaniBangles";
import RajasthaniAnklets from "./Pages/Rajasthani/RajasthaniAnklets";

import MarathiRings from "./Pages/Marathi/MarathiRings";
import MarathiNecklaces from "./Pages/Marathi/MarathiNecklaces";
import MarathiEarrings from "./Pages/Marathi/MarathiEarrings";
import MarathiBangles from "./Pages/Marathi/MarathiBangles";
import MarathiAnklets from "./Pages/Marathi/MarathiAnklets";

import SouthRings from "./Pages/South/SouthRings";
import SouthNecklaces from "./Pages/South/SouthNecklaces";
import SouthEarrings from "./Pages/South/SouthEarrings";
import SouthBangles from "./Pages/South/SouthBangles";
import SouthAnklets from "./Pages/South/SouthAnklets";

import Login from "./Pages/Login";
import SearchResults from "./Pages/SearchResults";
import Footer from "./Components/Footer";
import Gujarati from "./Components/Gujarati";
import Rajasthani from "./Components/Rajasthani";
import Marathi from "./Components/Marathi";
import South from "./Components/South";

import Collection from "./Components/Collection";
import Cart from "./Pages/Cart";
//import Products from "./Components/Products";
import Wishlist from "./Components/Wishlist";
import Rings from "./Pages/Rings";
import Necklaces from "./Pages/Necklaces";
import Earrings from "./Pages/Earrings";
import Bangles from "./Pages/Bangles";
import Ankelets from "./Pages/Ankelets";
import Mangalsutra from "./Pages/Mangalsutra";
import MaangTikka from "./Pages/MaangTikka";
import Nath from "./Pages/Nath";
import NewArrivals from "./Pages/Collection/NewArrivals";
//import BestSeller from "./Pages/Collection/BestSeller";
//import BridalCollection from "./Pages/Collection/BridalCollection";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/rings" element={<GujaratiRings/>}/>
        <Route path="/necklaces" element={<GujaratiNecklaces/>}/>
        <Route path="/earrings" element={<GujaratiEarrings/>}/>
        <Route path="/bangles" element={<GujaratiBangles/>}/>
        <Route path="/anklets" element={<GujaratiAnklets/>}/>
        
        <Route path="/ring" element={<RajasthaniRings/>}/>
        <Route path="/necklace" element={<RajasthaniNecklaces/>}/>
        <Route path="/earring" element={<RajasthaniEarrings/>}/>
        <Route path="/bangle" element={<RajasthaniBangles/>}/>
        <Route path="/anklet" element={<RajasthaniAnklets/>}/>
        
        <Route path="/ring1" element={<MarathiRings/>}/>
        <Route path="/necklace1" element={<MarathiNecklaces/>}/>
        <Route path="/earring1" element={<MarathiEarrings/>}/>
        <Route path="/bangle1" element={<MarathiBangles/>}/>
        <Route path="/anklet1" element={<MarathiAnklets/>}/>
        
        <Route path="/ring2" element={<SouthRings/>}/>
        <Route path="/necklace2" element={<SouthNecklaces/>}/>
        <Route path="/earring2" element={<SouthEarrings/>}/>
        <Route path="/bangle2" element={<SouthBangles/>}/>
        <Route path="/anklet2" element={<SouthAnklets/>}/>

        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/gujarat" element={<Gujarati />} />
        <Route path="/rajasthan" element={<Rajasthani />} />
        <Route path="/marath" element={<Marathi />} />
        <Route path="/sout" element={<South />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/rin" element={<Rings/>}/>
        <Route path="/nec" element={<Necklaces/>}/>
        <Route path="/ear" element={<Earrings/>}/>
        <Route path="/ban" element={<Bangles/>}/>
        <Route path="/ank" element={<Ankelets/>}/>
        <Route path="/mangalsutra" element={<Mangalsutra/>}/>
        <Route path="/maangtikka" element={<MaangTikka/>}/>
        <Route path="/nath" element={<Nath/>}/>
        <Route path="/new-arrivals" element={<NewArrivals/>}/>
        
        
      </Routes>
      
      <Footer/>
      

    </div>
  );
}

export default App;