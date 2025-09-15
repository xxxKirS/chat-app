import { Routes } from 'react-router-dom';
import NavBar from './components/NavBar';

function App() {
  return (
    <div className=''>
      <NavBar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/settings' element={<Settings />} />
      </Routes>
    </div>
  );
}

export default App;
