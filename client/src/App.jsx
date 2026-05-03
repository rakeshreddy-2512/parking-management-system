import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Payments from './pages/Payments';
import Auth from './pages/Auth';

export default function App(){
  return <div className='min-h-screen'>
    <header className='bg-slate-900 text-white p-4'><nav className='max-w-6xl mx-auto flex gap-4'>
      <Link to='/'>Dashboard</Link><Link to='/booking'>Book Slot</Link><Link to='/payments'>Payments</Link><Link to='/auth'>Auth</Link>
    </nav></header>
    <main className='max-w-6xl mx-auto p-6'><Routes>
      <Route path='/' element={<Dashboard/>}/><Route path='/booking' element={<Booking/>}/><Route path='/payments' element={<Payments/>}/><Route path='/auth' element={<Auth/>}/>
    </Routes></main>
  </div>
}
