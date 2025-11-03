import React from 'react'
import Home from './components/Home'
import Opening from './components/Opening'
import { useState,useEffect } from 'react';

function App() {

  const [isSplashVisible,setSplashVisible] = useState(true);
  useEffect(()=>{

    const timer=setTimeout(()=>{
     setSplashVisible(false);
    },4000)
    return()=>clearTimeout(timer)
  },[])
  return (
    <>
    {isSplashVisible && <Opening/>}
    <Home/>
    </>
  )
}

export default App