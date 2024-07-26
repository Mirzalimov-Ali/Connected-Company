import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import ScrollToTop from './scrollToTop'
import JobPostings from './components/jobPostings'
import JobInformation from './components/PostingJobs/JobInformation'
import JobDescription from './components/PostingJobs/jobDescription'
import JobBenefit from './components/PostingJobs/jobBenefits'
import TotalApplicants from './components/totalApplicants/totalApplicants'
import UserProfile from './components/profile/userProfile'
import CompanyProfile from './components/companyProfile/companyProfile'
import SavedApplicants from './components/savedApplicants/savedApplicants'
import JobStatisticsComponent from './components/jobStatistics/jobStatistics'

function RouterComponent() {
  return (
    <div>
      <ScrollToTop/>
      <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/job-posting-management' element={<JobPostings />}/>
          <Route path='/job-postings/step1' element={<JobInformation />}/>
          <Route path='/job-postings/step2' element={<JobDescription />}/>
          <Route path='/job-postings/step3' element={<JobBenefit />}/>
          <Route path='/total-applicants' element={<TotalApplicants />}/>
          <Route path='/user/:id' element={<UserProfile />}/>
          <Route path='/profile' element={<CompanyProfile />}/>
          <Route path='/saved-applicants' element={<SavedApplicants />}/>
          <Route path='/job-statistics' element={<JobStatisticsComponent />}/>
      </Routes>
    </div>
  )
}

export default RouterComponent
