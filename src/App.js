import './App.css';

import { NavBar } from './components/NavBar';
import { Contact } from './components/Contact.js';
import { Footer } from './components/Footer.js';

import 'bootstrap/dist/css/bootstrap.min.css';
import { Banner } from './components/Banner';

function App() {
  return (
    <div className="App">
      <NavBar></NavBar>
      <Banner></Banner>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
