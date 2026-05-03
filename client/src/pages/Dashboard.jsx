import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const data=[{name:'Mon',bookings:34,revenue:120},{name:'Tue',bookings:41,revenue:180},{name:'Wed',bookings:27,revenue:96},{name:'Thu',bookings:53,revenue:212},{name:'Fri',bookings:60,revenue:260}];
export default function Dashboard(){return <div className='space-y-6'>
<h1 className='text-3xl font-bold'>Analytics Dashboard</h1>
<div className='grid md:grid-cols-3 gap-4'>{['120 Total Slots','86 Active Bookings','$1,240 Revenue'].map(v=><div key={v} className='bg-white p-4 rounded-xl shadow'>{v}</div>)}</div>
<div className='bg-white p-4 rounded-xl shadow h-80'><ResponsiveContainer width='100%' height='100%'><BarChart data={data}><XAxis dataKey='name'/><YAxis/><Tooltip/><Bar dataKey='bookings' fill='#0f172a'/></BarChart></ResponsiveContainer></div>
</div>}
