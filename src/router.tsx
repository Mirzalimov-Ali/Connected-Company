import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import ScrollToTop from './scrollToTop'
import ActivedUserHome from './components/home/activedUserHome'
import JobPostings from './components/jobPostings'
import JobInformation from './components/PostingJobs/JobInformation'
import JobDescription from './components/PostingJobs/jobDescription'
import JobBenefit from './components/PostingJobs/jobBenefits'

function RouterComponent() {
  return (
    <div>
      <ScrollToTop/>
      <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/actived-user' element={<ActivedUserHome />}/>
          <Route path='/job-posting-management' element={<JobPostings />}/>
          <Route path='/job-postings/step1' element={<JobInformation />}/>
          <Route path='/job-postings/step2' element={<JobDescription />}/>
          <Route path='/job-postings/step3' element={<JobBenefit />}/>
      </Routes>
    </div>
  )
}

export default RouterComponent
