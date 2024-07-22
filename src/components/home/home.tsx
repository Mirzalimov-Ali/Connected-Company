import React, { useState } from 'react'
import { AdBox, AdContainer, AdImg, AdWrapper, AllAplicationsButton, Applied, Chart, ChartColorData, ChartData, ChartDataBox, ChartDataDiv, ChartDataLineOne, ChartDataLineTwo, ChartDataMiniDiv, ChartDate, ChartWrapper, ColorLine, ColorMiniDiv, Company, HomeWrapper, JobDesc, JobDiv, JobH1, JobLine, JobMidLine, JobOpen, JobStatistic, JobStatisticRight, JobStatistics, JobStatisticsHeader, JobStatisticsHeaderLeft, JobStatisticsLeft, JobStatisticsRight, JobTitle, Line, PeopleDiv, PostBox, PostDescription, Postings, PostingsDiv, PostingsWrapper, PostLineDiv, PostLineOne, PostLineThree, PostName, Procent, Proces, SavedContainer, SavedItem, SavedItemBottom, SavedItemTop, SavedWorkTitle, SavedWrapper, StatusBox, StatusContainer, StatusContainerLeft, StatusContainerRight, StatusContainerRightLineOne, StatusH1, StatusImgWrapper, StatusP, Summary, Tablist, TabsText, UserNumber, ViewAllPostingsText, WelcomeBox, WelcomeBoxButton, WelcomeBoxLeft, WelcomeLeftText, WelcomeRight } from './style'
import { Link } from 'react-router-dom'
import JobStatisticsChart from './jobStatisticsChart';

// =========== img ============
import cardImg1 from "../../assets/sec5-img1.png";
import cardImg2 from "../../assets/sec5-img2.png";
import cardImg3 from "../../assets/sec5-img3.png";
import womens from "../../assets/womens-img.png";
import userImg1 from "../../assets/user-icon1.png";
import userImg2 from "../../assets/user-icon2.png";
import userImg3 from "../../assets/user-icon3.png";

import manImage from '../../assets/man.svg'
import ActivatedUserNavbar from './activatedUserNavbar';

import personIcon from '../../assets/person-icon.svg'

import people1 from '../../assets/people1.svg'
import people2 from '../../assets/person2.svg'

import ApexCharts from 'apexcharts'
import ApexChart from './chart';
import WeekChart from '../charts/weekChart';
import MonthChart from '../charts/monthChart';
import YearChart from '../charts/yearChart';

const getRandomColor = () => {
  const colors = ['#AFBCFF', '#FECFF9', '#CDE8BF', '#FFECA7', '#D2C7DE', '#BDE3F6'];
  return colors[Math.floor(Math.random() * colors.length)];
}; 


function Home() {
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
    <div >
        <ActivatedUserNavbar/>
        <div style={{background: "#F8F8FF", minHeight: "100vh", display:"flex", flexDirection:"column", alignItems:"center"}}>

        <HomeWrapper>
          {/* <ApexChart/> */}

          <WelcomeBox>
            <WelcomeBoxLeft>
              <WelcomeLeftText>“ Hello, <span>URconnection</span>, Welcome!</WelcomeLeftText>
              <Link to={"/job-postings/step1"} style={{textDecoration: "none"}}><WelcomeBoxButton><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 17V7M7 12H17" stroke="#6E86FF" stroke-width="1.5" stroke-linecap="round"/></svg>Create new job listing</WelcomeBoxButton></Link>
            </WelcomeBoxLeft>
            <WelcomeRight src={manImage} alt="" />
          </WelcomeBox>
        </HomeWrapper>

        <PostingsWrapper> 
          <Link to={"/job-posting-management"} style={{textDecoration: "none"}}>
            <PostingsDiv>
              <ViewAllPostingsText>View all postings</ViewAllPostingsText>
              {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none"><path d="M8.35529 8.26309C8.24267 8.34595 8.15331 8.44436 8.09235 8.5527C8.03138 8.66105 8 8.77719 8 8.89448C8 9.01178 8.03138 9.12792 8.09235 9.23626C8.15331 9.34461 8.24267 9.44302 8.35529 9.52588L13.0691 13.0008L8.35529 16.4757C8.12813 16.6431 8.00051 16.8703 8.00051 17.1071C8.00051 17.3439 8.12813 17.571 8.35529 17.7385C8.58245 17.9059 8.89055 18 9.2118 18C9.53305 18 9.84114 17.9059 10.0683 17.7385L15.6447 13.6277C15.7573 13.5448 15.8467 13.4464 15.9077 13.3381C15.9686 13.2297 16 13.1136 16 12.9963C16 12.879 15.9686 12.7629 15.9077 12.6545C15.8467 12.5462 15.7573 12.4478 15.6447 12.3649L10.0683 8.25414C9.60664 7.91381 8.8291 7.91381 8.35529 8.26309Z" fill="#161C1C"/></svg> */}
            </PostingsDiv>
          </Link>

          <Postings>
            <PostBox borderColor={getRandomColor()}>
              <PostLineOne>
                <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
                  <Proces><svg xmlns="http://www.w3.org/2000/svg" width="37" height="40" viewBox="0 0 37 40" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.9844 3.33333C13.9844 1.49238 15.4564 0 17.2723 0C20.7044 0 24.0771 0.907734 27.0572 2.63353C30.0373 4.35933 32.5218 6.84347 34.2652 9.84057C36.0086 12.8377 36.9506 16.244 36.9981 19.7231C37.0456 23.2022 36.197 26.6337 34.5361 29.6786C32.8752 32.7235 30.4595 35.2764 27.5277 37.0852C24.5958 38.894 21.2492 39.896 17.8185 39.9923C14.3877 40.0887 10.9915 39.2759 7.96541 37.6344C4.93929 35.993 2.38793 33.5795 0.563367 30.6325C-0.401998 29.0732 0.0622274 27.0158 1.60024 26.0371C3.13826 25.0584 5.16765 25.5291 6.13301 27.0883C7.34939 29.053 9.0503 30.662 11.0677 31.7563C13.0851 32.8506 15.3492 33.3924 17.6364 33.3282C19.9236 33.264 22.1546 32.596 24.1092 31.3901C26.0638 30.1843 27.6743 28.4823 28.7815 26.4524C29.8888 24.4225 30.4545 22.1348 30.4228 19.8154C30.3911 17.496 29.7632 15.2251 28.6009 13.227C27.4386 11.229 25.7823 9.57288 23.7956 8.42235C21.8088 7.27182 19.5603 6.66667 17.2723 6.66667C15.4564 6.66667 13.9844 5.17428 13.9844 3.33333Z" fill="#9322C8"/></svg><Procent style={{position: "absolute"}}>67%</Procent></Proces>
                  <div>
                    <PostName>AI Engineer</PostName>
                    <Company>URconnection</Company>
                  </div>
                </div>

                <PeopleDiv>
                  <img src={people1} alt="" />
                  <img src={people2} alt="" style={{margin: "0 -20px"}}/>
                  <UserNumber>+99</UserNumber>
                </PeopleDiv>
              </PostLineOne>
              <PostDescription>Design lead takes charge of them, create styles and moodboard arrangements...  </PostDescription>
              <PostLineThree>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.5C3 3.67157 3.67157 3 4.5 3H19.5C20.3284 3 21 3.67157 21 4.5V19.5C21 20.3284 20.3284 21 19.5 21H4.5C3.67157 21 3 20.3284 3 19.5V4.5ZM19.5 4.5H4.5V19.5H19.5V4.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.5 1.5C16.9142 1.5 17.25 1.83579 17.25 2.25V5.25C17.25 5.66421 16.9142 6 16.5 6C16.0858 6 15.75 5.66421 15.75 5.25V2.25C15.75 1.83579 16.0858 1.5 16.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 1.5C7.91421 1.5 8.25 1.83579 8.25 2.25V5.25C8.25 5.66421 7.91421 6 7.5 6C7.08579 6 6.75 5.66421 6.75 5.25V2.25C6.75 1.83579 7.08579 1.5 7.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M3 8.25C3 7.83579 3.33579 7.5 3.75 7.5H20.25C20.6642 7.5 21 7.83579 21 8.25C21 8.66421 20.6642 9 20.25 9H3.75C3.33579 9 3 8.66421 3 8.25Z" fill="#6E86FF"/></svg><p>2024.09.09</p></PostLineDiv>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 21.75C4.5 21.3358 4.83579 21 5.25 21H18.75C19.1642 21 19.5 21.3358 19.5 21.75C19.5 22.1642 19.1642 22.5 18.75 22.5H5.25C4.83579 22.5 4.5 22.1642 4.5 21.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 7.5C10.7574 7.5 9.75 8.50736 9.75 9.75C9.75 10.9926 10.7574 12 12 12C13.2426 12 14.25 10.9926 14.25 9.75C14.25 8.50736 13.2426 7.5 12 7.5ZM8.25 9.75C8.25 7.67893 9.92893 6 12 6C14.0711 6 15.75 7.67893 15.75 9.75C15.75 11.8211 14.0711 13.5 12 13.5C9.92893 13.5 8.25 11.8211 8.25 9.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 3C10.2098 3 8.4929 3.71116 7.22703 4.97703C5.96116 6.2429 5.25 7.95979 5.25 9.75C5.25 12.855 6.98389 15.6822 8.81595 17.7891C9.72283 18.832 10.6316 19.6729 11.3139 20.2528C11.5837 20.4821 11.8172 20.6699 12 20.8125C12.1828 20.6699 12.4163 20.4821 12.6861 20.2528C13.3684 19.6729 14.2772 18.832 15.184 17.7891C17.0161 15.6822 18.75 12.855 18.75 9.75C18.75 7.95979 18.0388 6.2429 16.773 4.97703C15.5071 3.71116 13.7902 3 12 3ZM12 21.75C11.5699 22.3644 11.5697 22.3643 11.5695 22.3641L11.5688 22.3637L11.5671 22.3624L11.5615 22.3585L11.5425 22.345C11.5263 22.3334 11.5031 22.3167 11.4736 22.2952C11.4144 22.252 11.3294 22.189 11.2223 22.1071C11.0081 21.9434 10.7049 21.7038 10.3424 21.3957C9.61838 20.7803 8.65217 19.8867 7.68405 18.7734C5.76611 16.5678 3.75 13.395 3.75 9.75C3.75 7.56196 4.61919 5.46354 6.16637 3.91637C7.71354 2.36919 9.81196 1.5 12 1.5C14.188 1.5 16.2865 2.36919 17.8336 3.91637C19.3808 5.46354 20.25 7.56196 20.25 9.75C20.25 13.395 18.2339 16.5678 16.316 18.7734C15.3478 19.8867 14.3816 20.7803 13.6576 21.3957C13.2951 21.7038 12.9919 21.9434 12.7777 22.1071C12.6706 22.189 12.5856 22.252 12.5264 22.2952C12.4969 22.3167 12.4737 22.3334 12.4575 22.345L12.4385 22.3585L12.4329 22.3624L12.4312 22.3637L12.4305 22.3641C12.4303 22.3643 12.4301 22.3644 12 21.75ZM12 21.75L12.4301 22.3644C12.1719 22.5452 11.8281 22.5452 11.5699 22.3644L12 21.75Z" fill="#6E86FF"/></svg><p>South Korea</p></PostLineDiv>
              </PostLineThree>
              <Link to={"/total-applicants"} style={{textDecoration: 'none'}}>
                <AllAplicationsButton>
                  All Applicants
                  <div style={{position: "absolute", right: "40px"}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12H19" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 7L19 12L14 17" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </div>
                </AllAplicationsButton>
              </Link>
              </PostBox>

            <PostBox borderColor={getRandomColor()}>
              <PostLineOne>
                <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
                  <Proces><svg xmlns="http://www.w3.org/2000/svg" width="37" height="40" viewBox="0 0 37 40" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.9844 3.33333C13.9844 1.49238 15.4564 0 17.2723 0C20.7044 0 24.0771 0.907734 27.0572 2.63353C30.0373 4.35933 32.5218 6.84347 34.2652 9.84057C36.0086 12.8377 36.9506 16.244 36.9981 19.7231C37.0456 23.2022 36.197 26.6337 34.5361 29.6786C32.8752 32.7235 30.4595 35.2764 27.5277 37.0852C24.5958 38.894 21.2492 39.896 17.8185 39.9923C14.3877 40.0887 10.9915 39.2759 7.96541 37.6344C4.93929 35.993 2.38793 33.5795 0.563367 30.6325C-0.401998 29.0732 0.0622274 27.0158 1.60024 26.0371C3.13826 25.0584 5.16765 25.5291 6.13301 27.0883C7.34939 29.053 9.0503 30.662 11.0677 31.7563C13.0851 32.8506 15.3492 33.3924 17.6364 33.3282C19.9236 33.264 22.1546 32.596 24.1092 31.3901C26.0638 30.1843 27.6743 28.4823 28.7815 26.4524C29.8888 24.4225 30.4545 22.1348 30.4228 19.8154C30.3911 17.496 29.7632 15.2251 28.6009 13.227C27.4386 11.229 25.7823 9.57288 23.7956 8.42235C21.8088 7.27182 19.5603 6.66667 17.2723 6.66667C15.4564 6.66667 13.9844 5.17428 13.9844 3.33333Z" fill="#9322C8"/></svg><Procent style={{position: "absolute"}}>67%</Procent></Proces>
                  <div>
                    <PostName>AI Engineer</PostName>
                    <Company>URconnection</Company>
                  </div>
                </div>

                <PeopleDiv>
                  <img src={people1} alt="" />
                  <img src={people2} alt="" style={{margin: "0 -20px"}}/>
                  <UserNumber>+99</UserNumber>
                </PeopleDiv>
              </PostLineOne>
              <PostDescription>Design lead takes charge of them, create styles and moodboard arrangements...  </PostDescription>
              <PostLineThree>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.5C3 3.67157 3.67157 3 4.5 3H19.5C20.3284 3 21 3.67157 21 4.5V19.5C21 20.3284 20.3284 21 19.5 21H4.5C3.67157 21 3 20.3284 3 19.5V4.5ZM19.5 4.5H4.5V19.5H19.5V4.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.5 1.5C16.9142 1.5 17.25 1.83579 17.25 2.25V5.25C17.25 5.66421 16.9142 6 16.5 6C16.0858 6 15.75 5.66421 15.75 5.25V2.25C15.75 1.83579 16.0858 1.5 16.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 1.5C7.91421 1.5 8.25 1.83579 8.25 2.25V5.25C8.25 5.66421 7.91421 6 7.5 6C7.08579 6 6.75 5.66421 6.75 5.25V2.25C6.75 1.83579 7.08579 1.5 7.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M3 8.25C3 7.83579 3.33579 7.5 3.75 7.5H20.25C20.6642 7.5 21 7.83579 21 8.25C21 8.66421 20.6642 9 20.25 9H3.75C3.33579 9 3 8.66421 3 8.25Z" fill="#6E86FF"/></svg><p>2024.09.09</p></PostLineDiv>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 21.75C4.5 21.3358 4.83579 21 5.25 21H18.75C19.1642 21 19.5 21.3358 19.5 21.75C19.5 22.1642 19.1642 22.5 18.75 22.5H5.25C4.83579 22.5 4.5 22.1642 4.5 21.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 7.5C10.7574 7.5 9.75 8.50736 9.75 9.75C9.75 10.9926 10.7574 12 12 12C13.2426 12 14.25 10.9926 14.25 9.75C14.25 8.50736 13.2426 7.5 12 7.5ZM8.25 9.75C8.25 7.67893 9.92893 6 12 6C14.0711 6 15.75 7.67893 15.75 9.75C15.75 11.8211 14.0711 13.5 12 13.5C9.92893 13.5 8.25 11.8211 8.25 9.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 3C10.2098 3 8.4929 3.71116 7.22703 4.97703C5.96116 6.2429 5.25 7.95979 5.25 9.75C5.25 12.855 6.98389 15.6822 8.81595 17.7891C9.72283 18.832 10.6316 19.6729 11.3139 20.2528C11.5837 20.4821 11.8172 20.6699 12 20.8125C12.1828 20.6699 12.4163 20.4821 12.6861 20.2528C13.3684 19.6729 14.2772 18.832 15.184 17.7891C17.0161 15.6822 18.75 12.855 18.75 9.75C18.75 7.95979 18.0388 6.2429 16.773 4.97703C15.5071 3.71116 13.7902 3 12 3ZM12 21.75C11.5699 22.3644 11.5697 22.3643 11.5695 22.3641L11.5688 22.3637L11.5671 22.3624L11.5615 22.3585L11.5425 22.345C11.5263 22.3334 11.5031 22.3167 11.4736 22.2952C11.4144 22.252 11.3294 22.189 11.2223 22.1071C11.0081 21.9434 10.7049 21.7038 10.3424 21.3957C9.61838 20.7803 8.65217 19.8867 7.68405 18.7734C5.76611 16.5678 3.75 13.395 3.75 9.75C3.75 7.56196 4.61919 5.46354 6.16637 3.91637C7.71354 2.36919 9.81196 1.5 12 1.5C14.188 1.5 16.2865 2.36919 17.8336 3.91637C19.3808 5.46354 20.25 7.56196 20.25 9.75C20.25 13.395 18.2339 16.5678 16.316 18.7734C15.3478 19.8867 14.3816 20.7803 13.6576 21.3957C13.2951 21.7038 12.9919 21.9434 12.7777 22.1071C12.6706 22.189 12.5856 22.252 12.5264 22.2952C12.4969 22.3167 12.4737 22.3334 12.4575 22.345L12.4385 22.3585L12.4329 22.3624L12.4312 22.3637L12.4305 22.3641C12.4303 22.3643 12.4301 22.3644 12 21.75ZM12 21.75L12.4301 22.3644C12.1719 22.5452 11.8281 22.5452 11.5699 22.3644L12 21.75Z" fill="#6E86FF"/></svg><p>South Korea</p></PostLineDiv>
              </PostLineThree>
              <Link to={"/total-applicants"} style={{textDecoration: "none"}}>
                <AllAplicationsButton>All Applicants <div style={{position: "absolute", right: "40px"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14 7L19 12L14 17" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg></div>
                </AllAplicationsButton>
              </Link>
            </PostBox>

            <PostBox borderColor={getRandomColor()}>
              <PostLineOne>
                <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
                  <Proces><svg xmlns="http://www.w3.org/2000/svg" width="37" height="40" viewBox="0 0 37 40" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.9844 3.33333C13.9844 1.49238 15.4564 0 17.2723 0C20.7044 0 24.0771 0.907734 27.0572 2.63353C30.0373 4.35933 32.5218 6.84347 34.2652 9.84057C36.0086 12.8377 36.9506 16.244 36.9981 19.7231C37.0456 23.2022 36.197 26.6337 34.5361 29.6786C32.8752 32.7235 30.4595 35.2764 27.5277 37.0852C24.5958 38.894 21.2492 39.896 17.8185 39.9923C14.3877 40.0887 10.9915 39.2759 7.96541 37.6344C4.93929 35.993 2.38793 33.5795 0.563367 30.6325C-0.401998 29.0732 0.0622274 27.0158 1.60024 26.0371C3.13826 25.0584 5.16765 25.5291 6.13301 27.0883C7.34939 29.053 9.0503 30.662 11.0677 31.7563C13.0851 32.8506 15.3492 33.3924 17.6364 33.3282C19.9236 33.264 22.1546 32.596 24.1092 31.3901C26.0638 30.1843 27.6743 28.4823 28.7815 26.4524C29.8888 24.4225 30.4545 22.1348 30.4228 19.8154C30.3911 17.496 29.7632 15.2251 28.6009 13.227C27.4386 11.229 25.7823 9.57288 23.7956 8.42235C21.8088 7.27182 19.5603 6.66667 17.2723 6.66667C15.4564 6.66667 13.9844 5.17428 13.9844 3.33333Z" fill="#9322C8"/></svg><Procent style={{position: "absolute"}}>67%</Procent></Proces>
                  <div>
                    <PostName>AI Engineer</PostName>
                    <Company>URconnection</Company>
                  </div>
                </div>

                <PeopleDiv>
                  <img src={people1} alt="" />
                  <img src={people2} alt="" style={{margin: "0 -20px"}}/>
                  <UserNumber>+99</UserNumber>
                </PeopleDiv>
              </PostLineOne>
              <PostDescription>Design lead takes charge of them, create styles and moodboard arrangements...  </PostDescription>
              <PostLineThree>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.5C3 3.67157 3.67157 3 4.5 3H19.5C20.3284 3 21 3.67157 21 4.5V19.5C21 20.3284 20.3284 21 19.5 21H4.5C3.67157 21 3 20.3284 3 19.5V4.5ZM19.5 4.5H4.5V19.5H19.5V4.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.5 1.5C16.9142 1.5 17.25 1.83579 17.25 2.25V5.25C17.25 5.66421 16.9142 6 16.5 6C16.0858 6 15.75 5.66421 15.75 5.25V2.25C15.75 1.83579 16.0858 1.5 16.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 1.5C7.91421 1.5 8.25 1.83579 8.25 2.25V5.25C8.25 5.66421 7.91421 6 7.5 6C7.08579 6 6.75 5.66421 6.75 5.25V2.25C6.75 1.83579 7.08579 1.5 7.5 1.5Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M3 8.25C3 7.83579 3.33579 7.5 3.75 7.5H20.25C20.6642 7.5 21 7.83579 21 8.25C21 8.66421 20.6642 9 20.25 9H3.75C3.33579 9 3 8.66421 3 8.25Z" fill="#6E86FF"/></svg><p>2024.09.09</p></PostLineDiv>
                <PostLineDiv><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 21.75C4.5 21.3358 4.83579 21 5.25 21H18.75C19.1642 21 19.5 21.3358 19.5 21.75C19.5 22.1642 19.1642 22.5 18.75 22.5H5.25C4.83579 22.5 4.5 22.1642 4.5 21.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 7.5C10.7574 7.5 9.75 8.50736 9.75 9.75C9.75 10.9926 10.7574 12 12 12C13.2426 12 14.25 10.9926 14.25 9.75C14.25 8.50736 13.2426 7.5 12 7.5ZM8.25 9.75C8.25 7.67893 9.92893 6 12 6C14.0711 6 15.75 7.67893 15.75 9.75C15.75 11.8211 14.0711 13.5 12 13.5C9.92893 13.5 8.25 11.8211 8.25 9.75Z" fill="#6E86FF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 3C10.2098 3 8.4929 3.71116 7.22703 4.97703C5.96116 6.2429 5.25 7.95979 5.25 9.75C5.25 12.855 6.98389 15.6822 8.81595 17.7891C9.72283 18.832 10.6316 19.6729 11.3139 20.2528C11.5837 20.4821 11.8172 20.6699 12 20.8125C12.1828 20.6699 12.4163 20.4821 12.6861 20.2528C13.3684 19.6729 14.2772 18.832 15.184 17.7891C17.0161 15.6822 18.75 12.855 18.75 9.75C18.75 7.95979 18.0388 6.2429 16.773 4.97703C15.5071 3.71116 13.7902 3 12 3ZM12 21.75C11.5699 22.3644 11.5697 22.3643 11.5695 22.3641L11.5688 22.3637L11.5671 22.3624L11.5615 22.3585L11.5425 22.345C11.5263 22.3334 11.5031 22.3167 11.4736 22.2952C11.4144 22.252 11.3294 22.189 11.2223 22.1071C11.0081 21.9434 10.7049 21.7038 10.3424 21.3957C9.61838 20.7803 8.65217 19.8867 7.68405 18.7734C5.76611 16.5678 3.75 13.395 3.75 9.75C3.75 7.56196 4.61919 5.46354 6.16637 3.91637C7.71354 2.36919 9.81196 1.5 12 1.5C14.188 1.5 16.2865 2.36919 17.8336 3.91637C19.3808 5.46354 20.25 7.56196 20.25 9.75C20.25 13.395 18.2339 16.5678 16.316 18.7734C15.3478 19.8867 14.3816 20.7803 13.6576 21.3957C13.2951 21.7038 12.9919 21.9434 12.7777 22.1071C12.6706 22.189 12.5856 22.252 12.5264 22.2952C12.4969 22.3167 12.4737 22.3334 12.4575 22.345L12.4385 22.3585L12.4329 22.3624L12.4312 22.3637L12.4305 22.3641C12.4303 22.3643 12.4301 22.3644 12 21.75ZM12 21.75L12.4301 22.3644C12.1719 22.5452 11.8281 22.5452 11.5699 22.3644L12 21.75Z" fill="#6E86FF"/></svg><p>South Korea</p></PostLineDiv>
              </PostLineThree>
              <Link to={"/total-applicants"} style={{textDecoration: 'none'}}><AllAplicationsButton>All Applicants <div style={{position: "absolute", right: "40px"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M5 12H19" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M14 7L19 12L14 17" stroke="#161C1C" stroke-linecap="round" stroke-linejoin="round"/>
</svg></div></AllAplicationsButton></Link>
            </PostBox>
          </Postings>
        </PostingsWrapper>

        <JobStatistics>
          <JobStatisticsLeft>
            <JobStatisticsHeader>
              <JobStatisticsHeaderLeft>
                <h2>Job statistics</h2>
                <p>Showing Jobstatistic Jul 19-25</p>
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
              {/* <Chart>
                <div style={{display: "flex", flexDirection:"column", alignItems: "center", marginLeft: "-55px"}}>
                  <JobStatisticsChart />
                  <ChartDate>
                    <p>Mon</p>
                    <p>Tue</p>
                    <p>Wed</p>
                    <p>Thu</p>
                    <p>Fri</p>
                    <p>Sat</p>
                    <p>Sun</p>
                  </ChartDate>
                </div>
                
                <ChartColorData>
                  <div>
                    <span style={{background: "#E3D3FB"}}/>
                    <p>Job View</p>
                  </div>
                  <div>
                    <span style={{background: "#C4DFDD"}}/>
                    <p>Job Applied</p>
                  </div>
                </ChartColorData>
              </Chart>

              <ChartData>
                <ChartDataBox>
                  <ChartDataLineOne>
                    <b>Job Views</b>
                    <div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M18.2667 9.66716C16.5834 5.75882 13.4167 3.33382 10.0001 3.33382C6.58339 3.33382 3.41672 5.75882 1.73339 9.66716C1.6875 9.7723 1.66382 9.88578 1.66382 10.0005C1.66382 10.1152 1.6875 10.2287 1.73339 10.3338C3.41672 14.2422 6.58339 16.6672 10.0001 16.6672C13.4167 16.6672 16.5834 14.2422 18.2667 10.3338C18.3126 10.2287 18.3363 10.1152 18.3363 10.0005C18.3363 9.88578 18.3126 9.7723 18.2667 9.66716ZM10.0001 15.0005C7.35006 15.0005 4.85839 13.0922 3.41672 10.0005C4.85839 6.90882 7.35006 5.00049 10.0001 5.00049C12.6501 5.00049 15.1417 6.90882 16.5834 10.0005C15.1417 13.0922 12.6501 15.0005 10.0001 15.0005ZM10.0001 6.66716C9.34078 6.66716 8.69632 6.86265 8.14816 7.22893C7.59999 7.5952 7.17275 8.11579 6.92046 8.72488C6.66816 9.33397 6.60215 10.0042 6.73077 10.6508C6.85939 11.2974 7.17686 11.8913 7.64303 12.3575C8.10921 12.8237 8.70315 13.1412 9.34975 13.2698C9.99636 13.3984 10.6666 13.3324 11.2757 13.0801C11.8848 12.8278 12.4053 12.4006 12.7716 11.8524C13.1379 11.3042 13.3334 10.6598 13.3334 10.0005C13.3334 9.11644 12.9822 8.26859 12.3571 7.64347C11.732 7.01835 10.8841 6.66716 10.0001 6.66716ZM10.0001 11.6672C9.67042 11.6672 9.34819 11.5694 9.07411 11.3863C8.80002 11.2031 8.5864 10.9428 8.46026 10.6383C8.33411 10.3338 8.3011 9.99864 8.36541 9.67534C8.42972 9.35204 8.58846 9.05507 8.82154 8.82198C9.05463 8.58889 9.3516 8.43016 9.6749 8.36585C9.99821 8.30154 10.3333 8.33455 10.6379 8.46069C10.9424 8.58684 11.2027 8.80046 11.3858 9.07454C11.569 9.34862 11.6667 9.67086 11.6667 10.0005C11.6667 10.4425 11.4911 10.8664 11.1786 11.179C10.866 11.4916 10.4421 11.6672 10.0001 11.6672Z" fill="white"/></svg>
                    </div>
                  </ChartDataLineOne>
                  <ChartDataLineTwo>
                    <h1>2,342</h1>
                    <ChartDataDiv>
                      <p>This Week </p>
                      <ChartDataMiniDiv>
                        <span>6.4%</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                          <g clip-path="url(#clip0_20_1079)">
                            <path d="M15 13.0005L10 8.00049L5 13.0005H15Z" fill="#6E86FF" stroke="#6E86FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                          </g>
                          <defs>
                            <clipPath id="clip0_20_1079">
                              <rect width="20" height="20" fill="white" transform="translate(0 0.500488)"/>
                            </clipPath>
                          </defs>
                        </svg>
                      </ChartDataMiniDiv>
                    </ChartDataDiv>
                  </ChartDataLineTwo>
                </ChartDataBox>

                <ChartDataBox>
                  <ChartDataLineOne>
                    <b>Job Applied</b>
                    <div style={{background: "#6E86FF"}}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><g clip-path="url(#clip0_20_1084)"><path d="M7.49996 4.16715H5.83329C5.39127 4.16715 4.96734 4.34275 4.65478 4.65531C4.34222 4.96787 4.16663 5.39179 4.16663 5.83382V15.8338C4.16663 16.2758 4.34222 16.6998 4.65478 17.0123C4.96734 17.3249 5.39127 17.5005 5.83329 17.5005H14.1666C14.6087 17.5005 15.0326 17.3249 15.3451 17.0123C15.6577 16.6998 15.8333 16.2758 15.8333 15.8338V5.83382C15.8333 5.39179 15.6577 4.96787 15.3451 4.65531C15.0326 4.34275 14.6087 4.16715 14.1666 4.16715H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8333 2.50049H9.16667C8.24619 2.50049 7.5 3.24668 7.5 4.16716C7.5 5.08763 8.24619 5.83382 9.16667 5.83382H10.8333C11.7538 5.83382 12.5 5.08763 12.5 4.16716C12.5 3.24668 11.7538 2.50049 10.8333 2.50049Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 10.0005H7.50833" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8334 10.0005H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 13.3338H7.50833" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8334 13.3338H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_20_1084"><rect width="20" height="20" fill="white" transform="translate(0 0.000488281)"/></clipPath></defs></svg>
                    </div>
                  </ChartDataLineOne>
                  <ChartDataLineTwo>
                    <h1>654</h1>
                    <ChartDataDiv>
                      <p>This Week </p>
                      <ChartDataMiniDiv>
                        <span style={{color: "#FF6550"}}>0.5%</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                          <g clip-path="url(#clip0_20_1091)">
                            <path d="M5 8.00049L10 13.0005L15 8.00049H5Z" fill="#FF6550" stroke="#FF6550" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                          </g>
                          <defs>
                            <clipPath id="clip0_20_1091">
                              <rect width="20" height="20" fill="white" transform="matrix(-1 0 0 -1 20 20.5005)"/>
                            </clipPath>
                          </defs>
                        </svg>
                      </ChartDataMiniDiv>
                    </ChartDataDiv>
                  </ChartDataLineTwo>
                </ChartDataBox>
              </ChartData> */}

              {/* <WeekChart/> */}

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
        
        {/* Status */}
        <StatusContainer>
          <StatusContainerLeft>
            <StatusH1>Recruitment status</StatusH1>
            <StatusP>indicates the current phase of job posting</StatusP>
          </StatusContainerLeft>
          <StatusContainerRight>
            <StatusContainerRightLineOne>
              <Link to={"/job-posting-management"} style={{ textDecoration: "none" }}><StatusBox borderColor={getRandomColor()} style={{gap: "46px"}}><StatusImgWrapper style={{background: "#C4DFDD"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 21C14.45 21 13.9793 20.8043 13.588 20.413C13.1967 20.0217 13.0007 19.5507 13 19V15C13 14.45 13.196 13.9793 13.588 13.588C13.98 13.1967 14.4507 13.0007 15 13H19C19.55 13 20.021 13.196 20.413 13.588C20.805 13.98 21.0007 14.4507 21 15V19C21 19.55 20.8043 20.021 20.413 20.413C20.0217 20.805 19.5507 21.0007 19 21H15ZM15 11C14.45 11 13.9793 10.8043 13.588 10.413C13.1967 10.0217 13.0007 9.55067 13 9V5C13 4.45 13.196 3.97933 13.588 3.588C13.98 3.19667 14.4507 3.00067 15 3H19C19.55 3 20.021 3.196 20.413 3.588C20.805 3.98 21.0007 4.45067 21 5V9C21 9.55 20.8043 10.021 20.413 10.413C20.0217 10.805 19.5507 11.0007 19 11H15ZM5 11C4.45 11 3.97933 10.8043 3.588 10.413C3.19667 10.0217 3.00067 9.55067 3 9V5C3 4.45 3.196 3.97933 3.588 3.588C3.98 3.19667 4.45067 3.00067 5 3H9C9.55 3 10.021 3.196 10.413 3.588C10.805 3.98 11.0007 4.45067 11 5V9C11 9.55 10.8043 10.021 10.413 10.413C10.0217 10.805 9.55067 11.0007 9 11H5ZM5 21C4.45 21 3.97933 20.8043 3.588 20.413C3.19667 20.0217 3.00067 19.5507 3 19V15C3 14.45 3.196 13.9793 3.588 13.588C3.98 13.1967 4.45067 13.0007 5 13H9C9.55 13 10.021 13.196 10.413 13.588C10.805 13.98 11.0007 14.4507 11 15V19C11 19.55 10.8043 20.021 10.413 20.413C10.0217 20.805 9.55067 21.0007 9 21H5Z" fill="#161C1C"/></svg></StatusImgWrapper>All</StatusBox></Link>
              <StatusBox borderColor={getRandomColor()} style={{gap: "26px"}}><StatusImgWrapper style={{background: "#CFE4FF"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M11.5035 22C10.0522 22 8.68717 21.7247 7.4085 21.174C6.13061 20.6226 5.01878 19.8743 4.073 18.9293C3.12722 17.9843 2.37861 16.8737 1.82717 15.5973C1.27572 14.321 1 12.9564 1 11.5035C1 10.0506 1.27572 8.68561 1.82717 7.4085C2.37783 6.13061 3.12489 5.01878 4.06833 4.073C5.01178 3.12722 6.12283 2.37861 7.4015 1.82717C8.68017 1.27572 10.0452 1 11.4965 1C12.9478 1 14.3128 1.27572 15.5915 1.82717C16.8694 2.37783 17.9812 3.12528 18.927 4.0695C19.8728 5.01372 20.6214 6.12478 21.1728 7.40267C21.7243 8.68055 22 10.0452 22 11.4965C22 12.9478 21.7247 14.3128 21.174 15.5915C20.6233 16.8702 19.8751 17.982 18.9293 18.927C17.9836 19.872 16.8729 20.6206 15.5973 21.1728C14.3218 21.7251 12.9572 22.0008 11.5035 22ZM11.5 20.8333C14.1056 20.8333 16.3125 19.9292 18.1208 18.1208C19.9292 16.3125 20.8333 14.1056 20.8333 11.5C20.8333 8.89444 19.9292 6.6875 18.1208 4.87917C16.3125 3.07083 14.1056 2.16667 11.5 2.16667C8.89444 2.16667 6.6875 3.07083 4.87917 4.87917C3.07083 6.6875 2.16667 8.89444 2.16667 11.5C2.16667 14.1056 3.07083 16.3125 4.87917 18.1208C6.6875 19.9292 8.89444 20.8333 11.5 20.8333ZM7.552 15.4492V12.8708L14.5042 5.94783L17.0592 8.518L10.1292 15.448L7.552 15.4492ZM14.5042 9.63333L15.5833 8.518L14.5042 7.41667L13.3958 8.525L14.5042 9.63333Z" fill="#161C1C"/></svg></StatusImgWrapper>Draft</StatusBox>
              <StatusBox borderColor={getRandomColor()} style={{gap: "18px "}} className='status-box-long2'><StatusImgWrapper style={{background: "rgba(110, 134, 255, 0.50)"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 1.5C9.9233 1.5 7.89323 2.11581 6.16652 3.26957C4.4398 4.42332 3.09399 6.0632 2.29927 7.98182C1.50455 9.90045 1.29661 12.0116 1.70176 14.0484C2.1069 16.0852 3.10693 17.9562 4.57538 19.4246C6.04383 20.8931 7.91476 21.8931 9.95156 22.2982C11.9884 22.7034 14.0996 22.4955 16.0182 21.7007C17.9368 20.906 19.5767 19.5602 20.7304 17.8335C21.8842 16.1068 22.5 14.0767 22.5 12C22.4968 9.2162 21.3896 6.54733 19.4211 4.57889C17.4527 2.61044 14.7838 1.50318 12 1.5ZM12 21C9.61306 21 7.32387 20.0518 5.63604 18.364C3.94822 16.6761 3 14.3869 3 12C3 9.61305 3.94822 7.32387 5.63604 5.63604C7.32387 3.94821 9.61306 3 12 3V12L18.3608 18.3608C17.5267 19.198 16.5353 19.8622 15.4437 20.3151C14.3522 20.768 13.1818 21.0008 12 21Z" fill="#161C1C"/></svg></StatusImgWrapper>In Progress</StatusBox>
            </StatusContainerRightLineOne>
            <div>
              <StatusBox borderColor={getRandomColor()} style={{gap: "18px"}} className='status-box-long'><StatusImgWrapper style={{background: "rgba(110, 134, 255, 0.50)"}}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><g clip-path="url(#clip0_1_391)"><path d="M17.4727 6.97266L18.5273 8.02734L9.75 16.8047L5.47266 12.5273L6.52734 11.4727L9.75 14.6953L17.4727 6.97266ZM12 0C13.1016 0 14.1641 0.140625 15.1875 0.421875C16.2109 0.703125 17.168 1.10547 18.0586 1.62891C18.9492 2.15234 19.7578 2.77734 20.4844 3.50391C21.2109 4.23047 21.8359 5.04297 22.3594 5.94141C22.8828 6.83984 23.2852 7.79688 23.5664 8.8125C23.8477 9.82812 23.9922 10.8906 24 12C24 13.1016 23.8594 14.1641 23.5781 15.1875C23.2969 16.2109 22.8945 17.168 22.3711 18.0586C21.8477 18.9492 21.2227 19.7578 20.4961 20.4844C19.7695 21.2109 18.957 21.8359 18.0586 22.3594C17.1602 22.8828 16.2031 23.2852 15.1875 23.5664C14.1719 23.8477 13.1094 23.9922 12 24C10.8984 24 9.83594 23.8594 8.8125 23.5781C7.78906 23.2969 6.83203 22.8945 5.94141 22.3711C5.05078 21.8477 4.24219 21.2227 3.51562 20.4961C2.78906 19.7695 2.16406 18.957 1.64062 18.0586C1.11719 17.1602 0.714844 16.207 0.433594 15.1992C0.152344 14.1914 0.0078125 13.125 0 12C0 10.8984 0.140625 9.83594 0.421875 8.8125C0.703125 7.78906 1.10547 6.83203 1.62891 5.94141C2.15234 5.05078 2.77734 4.24219 3.50391 3.51562C4.23047 2.78906 5.04297 2.16406 5.94141 1.64062C6.83984 1.11719 7.79297 0.714844 8.80078 0.433594C9.80859 0.152344 10.875 0.0078125 12 0ZM12 22.5C12.9609 22.5 13.8867 22.375 14.7773 22.125C15.668 21.875 16.5039 21.5234 17.2852 21.0703C18.0664 20.6172 18.7773 20.0664 19.418 19.418C20.0586 18.7695 20.6055 18.0625 21.0586 17.2969C21.5117 16.5312 21.8672 15.6953 22.125 14.7891C22.3828 13.8828 22.5078 12.9531 22.5 12C22.5 11.0391 22.375 10.1133 22.125 9.22266C21.875 8.33203 21.5234 7.49609 21.0703 6.71484C20.6172 5.93359 20.0664 5.22266 19.418 4.58203C18.7695 3.94141 18.0625 3.39453 17.2969 2.94141C16.5312 2.48828 15.6953 2.13281 14.7891 1.875C13.8828 1.61719 12.9531 1.49219 12 1.5C11.0391 1.5 10.1133 1.625 9.22266 1.875C8.33203 2.125 7.49609 2.47656 6.71484 2.92969C5.93359 3.38281 5.22266 3.93359 4.58203 4.58203C3.94141 5.23047 3.39453 5.9375 2.94141 6.70312C2.48828 7.46875 2.13281 8.30469 1.875 9.21094C1.61719 10.1172 1.49219 11.0469 1.5 12C1.5 12.9609 1.625 13.8867 1.875 14.7773C2.125 15.668 2.47656 16.5039 2.92969 17.2852C3.38281 18.0664 3.93359 18.7773 4.58203 19.418C5.23047 20.0586 5.9375 20.6055 6.70312 21.0586C7.46875 21.5117 8.30469 21.8672 9.21094 22.125C10.1172 22.3828 11.0469 22.5078 12 22.5Z" fill="#161C1C"/></g><defs><clipPath id="clip0_1_391"><rect width="24" height="24" fill="white"/></clipPath></defs></svg></StatusImgWrapper>Hiring Closed</StatusBox>
            </div>
          </StatusContainerRight>
        </StatusContainer>

        {/* Ad */}
        <AdContainer>
          <h1>Hiring Foreign employees is incredibly simple with Connected!</h1>
          <div style={{display:"flex", alignItems:"center", gap:"11px"}}>
            <AdWrapper>
              <AdBox style={{boxShadow:"0px 4px 4px 0px #E3D3FB"}}>
                <img src={cardImg1} alt="" />
                <b>Build your job easy</b>
                <p>Follow simple steps, you will post a job so easy and fast</p>
              </AdBox>
              <AdBox style={{boxShadow:"0px 4px 4px 0px #C4DFDD"}}>
                <img src={cardImg2} alt="" />
                <b>AI Candidate Matching</b>
                <p>Follow simple steps, you will post a job so easy and fast</p>
              </AdBox>
              <AdBox>
                <img src={cardImg3} alt="" />
                <b>Communication</b>
                <p>Follow simple steps, you will post a job so easy and fast</p>
              </AdBox>
            </AdWrapper>
            <AdImg src={womens} alt="" />
          </div>
        </AdContainer>

      {/* ================ saved-works / job-offer ================ */}
        <SavedContainer>
          <SavedWrapper>
            <div style={{display:"flex", gap:"30px", flexDirection:"column"}}>
                <SavedWorkTitle>
                  <p>Saved Workers</p>
                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="ic:round-navigate-next">
                    <path id="Vector" d="M8.35529 8.26309C8.24267 8.34595 8.15331 8.44436 8.09235 8.5527C8.03138 8.66105 8 8.77719 8 8.89448C8 9.01178 8.03138 9.12792 8.09235 9.23626C8.15331 9.34461 8.24267 9.44302 8.35529 9.52588L13.0691 13.0008L8.35529 16.4757C8.12813 16.6431 8.00051 16.8703 8.00051 17.1071C8.00051 17.3439 8.12813 17.571 8.35529 17.7385C8.58245 17.9059 8.89055 18 9.2118 18C9.53305 18 9.84114 17.9059 10.0683 17.7385L15.6447 13.6277C15.7573 13.5448 15.8467 13.4464 15.9077 13.3381C15.9686 13.2297 16 13.1136 16 12.9963C16 12.879 15.9686 12.7629 15.9077 12.6545C15.8467 12.5462 15.7573 12.4478 15.6447 12.3649L10.0683 8.25414C9.60664 7.91381 8.8291 7.91381 8.35529 8.26309Z" fill="#161C1C"/>
                    </g>
                  </svg>
                </SavedWorkTitle>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg1} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Applied</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg2} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Applied</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg3} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Applied</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg1} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Applied</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
            </div>

            {/* ============= job-offer ================ */}
            <div style={{display:"flex", gap:"30px", flexDirection:"column"}}>
                <SavedWorkTitle>
                  <p>Job Offer</p>
                  <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="ic:round-navigate-next">
                  <path id="Vector" d="M8.35529 8.26309C8.24267 8.34595 8.15331 8.44436 8.09235 8.5527C8.03138 8.66105 8 8.77719 8 8.89448C8 9.01178 8.03138 9.12792 8.09235 9.23626C8.15331 9.34461 8.24267 9.44302 8.35529 9.52588L13.0691 13.0008L8.35529 16.4757C8.12813 16.6431 8.00051 16.8703 8.00051 17.1071C8.00051 17.3439 8.12813 17.571 8.35529 17.7385C8.58245 17.9059 8.89055 18 9.2118 18C9.53305 18 9.84114 17.9059 10.0683 17.7385L15.6447 13.6277C15.7573 13.5448 15.8467 13.4464 15.9077 13.3381C15.9686 13.2297 16 13.1136 16 12.9963C16 12.879 15.9686 12.7629 15.9077 12.6545C15.8467 12.5462 15.7573 12.4478 15.6447 12.3649L10.0683 8.25414C9.60664 7.91381 8.8291 7.91381 8.35529 8.26309Z" fill="#161C1C"/>
                  </g>
                  </svg>
                </SavedWorkTitle>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg1} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied className='green'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="black"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Checked</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg2} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Not Checked</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg3} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="white"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Offer Accepted</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
              <SavedItem borderColor={getRandomColor()}>
                <SavedItemTop>
                  <div style={{display:"flex", gap:"22px", }}>
                    <img src={userImg1} alt="" />
                    <div>
                      <b>Design Lead</b>
                      <p style={{fontSize:"12px", marginTop:"3px"}}>URconnection</p>
                    </div>
                  </div>
                  <Applied className='pink'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <g clip-path="url(#clip0_104_8270)">
                        <path d="M6 1C3.24 1 1 3.24 1 6C1 8.76 3.24 11 6 11C8.76 11 11 8.76 11 6C11 3.24 8.76 1 6 1ZM4.645 8.145L2.85 6.35C2.655 6.155 2.655 5.84 2.85 5.645C3.045 5.45 3.36 5.45 3.555 5.645L5 7.085L8.44 3.645C8.635 3.45 8.95 3.45 9.145 3.645C9.34 3.84 9.34 4.155 9.145 4.35L5.35 8.145C5.16 8.34 4.84 8.34 4.645 8.145Z" fill="black"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_104_8270">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <p>Offer Declined</p>
                  </Applied>
                </SavedItemTop>
                <SavedItemBottom>
                  <div className='pink' style={{display: "flex", alignItems: "center", gap: "8px"}}>
                    <img src={personIcon} alt="" />
                    Marria Joyce
                  </div>
                  <div className='purple'>
                    1997.09.09
                  </div>
                  <div className='green'>
                    Russian 
                  </div>
                </SavedItemBottom>
              </SavedItem>
            </div>
          </SavedWrapper>

          <AdImg src={womens} className='mobile-flex-img'/>
        </SavedContainer>
        </div>
    </div>
  )
}

export default Home