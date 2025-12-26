// import Header from './header.tsx';
import { RouterProvider } from 'react-router';
import router from './route/router.ts';
import { useState, useEffect} from 'react';
import Snowfall from 'react-snowfall';
// import {RouterProvider } from 'react-router'
// import router from './route/router.ts'

function App() {

  const [msg, setMsg] = useState("")

  useEffect(() => {
    fetch('http://localhost:3000/register?value=1')
    .then(res=>res.json())
    .then(result => setMsg(result.x))
    .catch(err=> console.error(err));
  }, [])

  return(
    <>
    {/* <h1>{msg}</h1> */}
    <Snowfall color='white'/>
    <RouterProvider router={router}/>
    </>
  );
}
export default App
