import React, { useState } from 'react'
import { B, Container, Desc, Title, Wrapper } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'
import { ChartWrapper, ColorLine, ColorMiniDiv, JobDesc, JobDiv, JobH1, JobLine, JobMidLine, JobOpen, JobStatistic, JobStatisticRight, JobStatistics, JobStatisticsHeader, JobStatisticsHeaderLeft, JobStatisticsLeft, JobStatisticsRight, JobTitle, Line, Summary, Tablist, TabsText } from '../home/style'
import { BenefitBox, BenefitWrapper, ButtonWrapper, ColorfulItem, CompanyData, CompanyData_Left, CompanyData_Right, CompanyData_Right_LineOne, CompanyImgWrapper, CompanyImgWrapperRight, CompanyTitle, ContactBox, ContactWrapper, DataDiv, DataLeft, DataLine, EditButton, EditButtonImg, Homepage, P, Position_Right, Position_Right_LineTwo, Position_Title, PositionColorfulWrapper, PositionItem, PositionWrapper, SettingButton, ShowAllJobs, SpaceBetween, VerticalLine, Wrapper2 } from '../companyProfile/style'
import WeekChart from '../charts/weekChart';
import MonthChart from '../charts/monthChart';
import YearChart from '../charts/yearChart';

import positionImg from '../../assets/position-img.png'

function JobStatisticsComponent() {
  const [ statistics, setStatistics ] = useState<string>("week");

  const [ tabs, setTabs ] = useState<string>("overview")

  function handleOpenChart() {
    if(statistics === "week") {
      return <WeekChart/>
    }
    if(statistics === "month") {
      return <MonthChart/>
    }
    if(statistics === "year") {
      return <YearChart/>
    }
  }
  return (
    <Container>
        <ActivatedUserNavbar/>

        <Wrapper>
          <Title>Job Statistics</Title>
          <Desc>Here is your job listings statistic report from July 19 - July 25.</Desc>

          <JobStatistics>
          <JobStatisticsLeft>
            <JobStatisticsHeader>
              <JobStatisticsHeaderLeft>
              </JobStatisticsHeaderLeft>
              <JobStatisticsRight>
            <JobStatistic
              onClick={() => setStatistics("week")} 
              isActive={statistics === "week"}
            >
              Week
            </JobStatistic>
            <JobStatistic 
              onClick={() => setStatistics("month")} 
              isActive={statistics === "month"}
            >
              Month
            </JobStatistic>
            <JobStatistic 
              onClick={() => setStatistics("year")} 
              isActive={statistics === "year"}
            >
              Year
            </JobStatistic>
          </JobStatisticsRight>
            </JobStatisticsHeader>
            <Tablist>
              <TabsText onClick={() => setTabs("overview")} isActive={tabs === "overview"}>Overview</TabsText>
              <TabsText onClick={() => setTabs("jobsView")} isActive={tabs === "jobsView"}>Jobs View</TabsText>
              <TabsText onClick={() => setTabs("jobsApplied")} isActive={tabs === "jobsApplied"}>Jobs Applied</TabsText>
            </Tablist>
            <Line/>
            <ChartWrapper>
              {handleOpenChart()}
            </ChartWrapper>
          </JobStatisticsLeft>
          
          <JobStatisticRight>
            <JobOpen>
              <JobTitle>Job Open</JobTitle>
              <JobDiv>
                <JobH1>12</JobH1>
                <JobDesc>Jobs Opened</JobDesc>
              </JobDiv>
            </JobOpen>
            <Summary>
              <JobTitle>Applicants Summary</JobTitle>
              <JobDiv>
                <JobH1>67</JobH1>
                <JobDesc>Applicants</JobDesc>
              </JobDiv>
              <JobLine>
                <JobMidLine style={{width: "150px", background: "#9C88FF"}}/>
                <JobMidLine style={{width: "77px", background: "#6ECDB3"}}/>
                <JobMidLine style={{width: "40px", background: "#26A4FF"}}/>
                <JobMidLine style={{width: "20px", background: "#FFB836"}}/>
                <JobMidLine style={{width: "16px", background: "#FF6550"}}/>
              </JobLine>
              <ColorLine>
                <div style={{width: "150px"}}>
                  <ColorMiniDiv style={{background: "#9C88FF"}}/>
                  <p>Full Time : <span>45</span></p>
                </div>
                <div>
                  <ColorMiniDiv style={{background: "#FFB836"}}/>
                  <p>Internship : <span>32</span></p>
                </div>
              </ColorLine>
              <ColorLine>
                <div style={{width: "150px"}}>
                  <ColorMiniDiv style={{background: "#6ECDB3"}}/>
                  <p>Part-Time : <span>24</span></p>
                </div>
                <div>
                  <ColorMiniDiv style={{background: "#FF6550"}}/>
                  <p>Contract : <span>30</span></p>
                </div>
              </ColorLine>
              <ColorLine>
                <div style={{width: "150px"}}>
                  <ColorMiniDiv style={{background: "#26A4FF"}}/>
                  <p>Remote : <span>22</span></p>
                </div>
              </ColorLine>
            </Summary>
          </JobStatisticRight>
          </JobStatistics>

          <div style={{marginTop: "100px"}}>
            <SpaceBetween>
                <B>Open Positions</B>
                <ShowAllJobs>
                    <p>Show all jobs</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="15" viewBox="0 0 18 15" fill="none">
                        <path d="M16.75 7.72461L1.75 7.72461" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M10.7002 1.701L16.7502 7.725L10.7002 13.75" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </ShowAllJobs>
            </SpaceBetween>

            <PositionWrapper>
                <PositionItem>
                    <img src={positionImg} alt="" />
                    <Position_Right>
                        <Position_Title>Brand Designer</Position_Title>
                        <Position_Right_LineTwo>
                            <p>Nomad</p>
                            <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                                <circle cx="2" cy="2.5" r="2" fill="#7C8493"/>
                            </svg>
                            <p>Gangnam</p>
                        </Position_Right_LineTwo>
                        <PositionColorfulWrapper>
                            <ColorfulItem style={{background: "#CFE4FF"}}>Full-Time</ColorfulItem>
                            <VerticalLine/>
                            <ColorfulItem style={{background: "#E3D3FB"}}>Marketing</ColorfulItem>
                            <ColorfulItem style={{background: "#C4DFDD"}}>Design</ColorfulItem>
                        </PositionColorfulWrapper>
                    </Position_Right>
                </PositionItem>

                <PositionItem>
                    <img src={positionImg} alt="" />
                    <Position_Right>
                        <Position_Title>Marketing</Position_Title>
                        <Position_Right_LineTwo>
                            <p>Nomad</p>
                            <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                                <circle cx="2" cy="2.5" r="2" fill="#7C8493"/>
                            </svg>
                            <p>Gangnam</p>
                        </Position_Right_LineTwo>
                        <PositionColorfulWrapper>
                            <ColorfulItem style={{background: "#CFE4FF"}}>Full-Time</ColorfulItem>
                            <VerticalLine/>
                            <ColorfulItem style={{background: "#E3D3FB"}}>Marketing</ColorfulItem>
                            <ColorfulItem style={{background: "#C4DFDD"}}>Design</ColorfulItem>
                        </PositionColorfulWrapper>
                    </Position_Right>
                </PositionItem>
            </PositionWrapper>
          </div>
        </Wrapper>
    </Container> 
  )
}

export default JobStatisticsComponent
