import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import JobPosting from './components/jobPosting'

function RouterComponent() {
  return (
    <div>
      <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/jobPosting' element={<JobPosting />}/>
      </Routes>
    </div>
  )
}

export default RouterComponent
