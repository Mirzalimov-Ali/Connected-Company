import React from 'react'
import { AboutMeWrapper, BlueBox, BlueBoxWrapper, DataBox, DataRow, DataRowDiv, DataWrapper, Desc, EducationWrapper, EducationWrapperLeft, P, PersonalInfoContainer, ProJob, RightTop, RightTopLine } from './style'

import u1 from '../../assets/univer-icon.png'
import u2 from '../../assets/univer2-icon.png'
import twitter from '../../assets/twitter.png'

interface Employee {
  id: number;
  fullName: string;
  level: string;
  hiringStage: string;
  appliedDate: string;
  jobRole: string;
}

interface ResumeProps  {
  data: Employee;
}

function Resume({data}: ResumeProps) {
  return (
    <div>
      <PersonalInfoContainer>
        <h3>Personal Info</h3>

        <div>
          <DataRowDiv style={{marginBottom: "16px"}}>
            <DataRow>
              <p>Full Name</p>
              <b>{data.fullName}</b>
            </DataRow>
            <DataRow>
              <p>Gender</p>
              <b>Male</b>
            </DataRow>
          </DataRowDiv>

          <DataRowDiv style={{marginBottom: "16px"}}>
            <DataRow>
              <p>Date of Birth</p>
              <b>March 23, 1995 <span>(26 y.o)</span></b>
            </DataRow>
            <DataRow>
              <p>Language</p>
              <b>English, Korean, Indian</b>
            </DataRow>
          </DataRowDiv>

          <DataRowDiv>
            <DataRow>
              <p>Address</p>
              <b>4517 Suwon. Chungmu-ro 19-2, South Koreaa </b>
            </DataRow>
          </DataRowDiv>
        </div>
      </PersonalInfoContainer>

      <RightTopLine style={{margin: '24px 0'}}/>

      <PersonalInfoContainer>
        <h3>Professional Info</h3>
        <AboutMeWrapper>
          <p>About Me</p>
          <b style={{marginBottom: "16px"}}>I’m a product designer + filmmaker currently working remotely at Twitter from beautiful Manchester, United Kingdom. I’m passionate about designing digital products that have a positive impact on the world.</b>
          <b>For 10 years, I’ve specialised in interface, experience & interaction design as well as working in user research and product strategy for product agencies, big tech companies & start-ups.</b>
        </AboutMeWrapper>
      </PersonalInfoContainer>

      <ProJob>
        <DataRow>
          <p>Current Job</p>
          <b>Product Designer</b>
        </DataRow>

        <DataRow>
          <p>Experience in Years</p>
          <b>4 Years</b>
        </DataRow>
      </ProJob>

      <ProJob>
        <DataRow style={{width: "186px"}}>
          <p>Highest Qualification Held</p>
          <b>Bachelors in Engineering</b>
        </DataRow>
        <DataRow>
          <p>Skill set</p>
          <BlueBoxWrapper>
            <BlueBox>Project Management</BlueBox>
            <BlueBox>Copywriting</BlueBox>
            <BlueBox>English</BlueBox>
          </BlueBoxWrapper>
        </DataRow>
      </ProJob>

      <DataWrapper style={{marginTop: "24px"}}>
        <DataBox>
          <P>Current Visa</P>
          <Desc>D 10</Desc>
        </DataBox>
        <DataBox>
          <P>Visa essued</P>
          <Desc>2019.09.30</Desc>
        </DataBox>
        <DataBox>
          <P>Visa expired</P>
          <Desc>2024.09.30</Desc>
        </DataBox>
      </DataWrapper>

      <DataWrapper style={{marginTop: "16px"}}>
        <DataBox>
          <P>Korean level</P>
          <Desc>Advanced</Desc>
        </DataBox>
        <DataBox>
          <P>Sertificate</P>
          <Desc>Topik 6</Desc>
        </DataBox>
      </DataWrapper>

      <RightTopLine style={{margin: "24px 0"}}/>

      <PersonalInfoContainer>
        <h3>Educations</h3>

        <EducationWrapper style={{marginBottom: "72px"}}>
          <img src={u1} alt="" />
          <EducationWrapperLeft>
            <h3>Shinhan University</h3>
            <P>Postgraduate degree, Applied Psychology</P>
            <P>2010 - 2012</P>
            <b>As an Applied Psychologist in the field of Consumer and Society, I am specialized in creating business opportunities by observing, analysing, researching and changing behaviour.</b>
          </EducationWrapperLeft>
        </EducationWrapper>

        <EducationWrapper style={{marginBottom: "48px"}}>
          <img src={u2} alt="" />
          <EducationWrapperLeft>
            <h3>University of Yongin</h3>
            <P>Bachelor of Arts, Visual Communication</P>
            <P>2005 - 2009</P>
            <b>As an Applied Psychologist in the field of Consumer and Society, I am specialized in creating business opportunities by observing, analysing, researching and changing behaviour.</b>
          </EducationWrapperLeft>
        </EducationWrapper>
      </PersonalInfoContainer>

      <PersonalInfoContainer>
        <h3>Experiences</h3>

        <EducationWrapper style={{marginBottom: "72px"}}>
          <img src={twitter} alt="" />
          <EducationWrapperLeft>
            <h3>Product Designer</h3>
            <span>
              <h4>Twitter</h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                <circle cx="2" cy="2.5" r="2" fill="#A8ADB7"/>
              </svg>
              <P>Full-Time</P>
              <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                <circle cx="2" cy="2.5" r="2" fill="#A8ADB7"/>
              </svg>
              <P>Jun 2019 - Present (1y 1m)</P>
            </span>
            <b>Gangnam, South Korea</b>
            <b>Created and executed social media plan for 10 brands utilizing multiple features and content types to increase brand outreach, engagement, and leads.</b>
          </EducationWrapperLeft>
        </EducationWrapper>

        <EducationWrapper>
          <img src={twitter} alt="" />
          <EducationWrapperLeft>
            <h3>Product Designer</h3>
            <span>
              <h4>Twitter</h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                <circle cx="2" cy="2.5" r="2" fill="#A8ADB7"/>
              </svg>
              <P>Full-Time</P>
              <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                <circle cx="2" cy="2.5" r="2" fill="#A8ADB7"/>
              </svg>
              <P>Jun 2019 - Present (1y 1m)</P>
            </span>
            <b>Gangnam, South Korea</b>
            <b>Created and executed social media plan for 10 brands utilizing multiple features and content types to increase brand outreach, engagement, and leads.</b>
          </EducationWrapperLeft>
        </EducationWrapper>
      </PersonalInfoContainer>
    </div>
  )
}

export default Resume