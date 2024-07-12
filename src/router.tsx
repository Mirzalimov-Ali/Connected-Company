import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import JobPosting from './components/jobPosting'
import ScrollToTop from './scrollToTop'
import ActivedUserHome from './components/home/activedUserHome'

function RouterComponent() {
  return (
    <div>
      <ScrollToTop/>
      <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/actived-user' element={<ActivedUserHome />}/>
          <Route path='/job-postings' element={<JobPosting />}/>
      </Routes>
    </div>
  )
}

export default RouterComponent
