import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
export default function Booking(){const [ticket,setTicket]=useState(null);
 const submit=(e)=>{e.preventDefault();const form=new FormData(e.target);setTicket({plate:form.get('plate'),slot:form.get('slot'),time:new Date().toISOString()});};
 return <div className='grid md:grid-cols-2 gap-6'>
 <form onSubmit={submit} className='bg-white p-6 rounded-xl shadow space-y-4'><h1 className='text-2xl font-bold'>Slot Booking</h1>
 <input name='plate' required placeholder='Vehicle Number' className='w-full border p-2 rounded'/><select name='slot' className='w-full border p-2 rounded'>{['A1','A2','B1','B2'].map(s=><option key={s}>{s}</option>)}</select>
 <button className='bg-slate-900 text-white px-4 py-2 rounded'>Book & Generate QR</button></form>
 <div className='bg-white p-6 rounded-xl shadow'>{ticket?<> <h2 className='font-semibold mb-2'>Entry QR</h2><QRCodeSVG value={JSON.stringify(ticket)} size={220}/><p className='mt-2 text-sm'>{ticket.plate} • {ticket.slot}</p></>:<p>Book a slot to generate entry QR.</p>}</div>
 </div>}
