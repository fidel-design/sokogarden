import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Makepayment from './components/Makepayment';

function App() {
  return (
    <BrowserRouter >
    <div className="App">
      <header className="App-header">
        <h1 className='text-success'>SokoGarden - Buy & Sell Online</h1>
      </header>
      <nav>
        <Link to={'/signup'} className='navlinks'>Signup</Link>
        <Link to={'/signin'} className='navlinks'>Signin</Link>
        <Link to={'/add_product'} className='navlinks'>Addproducts</Link>
        <Link to={'/'} className='navlinks'>Getproducts</Link>
      </nav>
      <Routes>
        <Route path='/signup' element = {<Signup/>} />
        <Route path='/signin' element = {<Signin/>} />
        <Route path='/add_product' element = {<Addproduct/>} />
        <Route path='/' element = {<Getproduct/>} />
        <Route path='/makepayment' element = {<Makepayment />} />
      </Routes>
    </div>
    </BrowserRouter>

  );
}

export default App;
