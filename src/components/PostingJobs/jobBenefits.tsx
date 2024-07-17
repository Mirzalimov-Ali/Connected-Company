import React, { useState } from 'react'

import { AddBenefitButton, AddSkillButton, CloseIcon, EmploymentRight, Grid, GridBox, GridBoxBottom, GridBoxTop, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, JobCategoriesText, JobTitleWrapperBox, JobTitleWrapperInput, Line, NextStep, PostJobContainer, PostJobMiniWrapper, PostJobWrapper, PriceBox, SalaryRight, Skill, Skills, SkillWrapper, StepWrapper, Title, VerticalLine } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'

import InformationImg from '../../assets/jobInformation-icon.svg'
import jobDescription from '../../assets/active-job-description-icon.svg'
import benefits from '../../assets/active-job-description-icon.svg'

import { Link, useNavigate } from 'react-router-dom'

import plusIcon from '../../assets/plus-icon-blue.svg'

import HealthIcon from '../../assets/Health-icon.svg'
import vacationIcon from '../../assets/vacation-icon.svg'
import developmentIcon from '../../assets/development-icon.svg'
import closeIcon from '../../assets/close-icon-black.svg'



function JobBenefit() {
  const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    navigate(-1);
  };
  return (
    <PostJobContainer>
      <ActivatedUserNavbar/>

      <PostJobWrapper>
        <PostJobMiniWrapper>

        <Title>Post a Job</Title>
        <StepWrapper>
          <InformationBox>
            <InformationCircle>
              <img src={InformationImg} alt="" />
            </InformationCircle>
            <InformationTextWrapper>
              <p>Step 1/3</p>
              <b>Job Information</b>
            </InformationTextWrapper>
          </InformationBox>

          <VerticalLine/>

          <InformationBox>
            <InformationCircle style={{background: "#C4DFDD"}}>
              <img src={jobDescription} alt="" style={{fill:"black"}}/>
            </InformationCircle>
            <InformationTextWrapper>
              <p>Step 2/3</p>
              <b>Job Description</b>
            </InformationTextWrapper>
          </InformationBox>

          <VerticalLine/>

          <InformationBox>
            <InformationCircle style={{background: "#E3D3FB"}}>
              <img src={benefits} alt="" />
            </InformationCircle>
            <InformationTextWrapper>
              <p>Step 3/3</p>
              <b>Perks & Benefit</b>
            </InformationTextWrapper>
          </InformationBox>
        </StepWrapper>

        <InformationDiv>
          <div>
            <InformationTitle>Basic Information</InformationTitle>
            <InformationDesc>List out your top benefits.</InformationDesc>
          </div>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Benefits</InformationTitle>
              <InformationDesc>Encourage more people to apply by <br /> sharing the attractive rewards and <br /> benefits you offer your employees</InformationDesc>
            </InformationWrapperLeft>
            <div>
              <AddBenefitButton><img src={plusIcon} alt="" />Add Benefit</AddBenefitButton>
              <Grid>
                <GridBox>
                  <GridBoxTop>
                    <img src={HealthIcon} alt="" />
                    <CloseIcon src={closeIcon} alt="" />
                  </GridBoxTop>
                  <GridBoxBottom>
                    <b>Full Healthcare</b>
                    <p>We believe in thriving communities and that starts with our team being happy and healthy.</p>
                  </GridBoxBottom>
                </GridBox>

                <GridBox>
                  <GridBoxTop>
                    <img src={vacationIcon} alt="" />
                    <CloseIcon src={closeIcon} alt="" />
                  </GridBoxTop>
                  <GridBoxBottom>
                    <b>Unlimited Vacation</b>
                    <p>We believe you should have a flexible schedule that makes space for family, wellness, and fun.</p>
                  </GridBoxBottom>
                </GridBox>

                <GridBox>
                  <GridBoxTop>
                    <img src={developmentIcon} alt="" />
                    <CloseIcon src={closeIcon} alt="" />
                  </GridBoxTop>
                  <GridBoxBottom>
                    <b>Skill Development</b>
                    <p>We believe in always learning and leveling up our skills. Whether it's a conference or online course.</p>
                  </GridBoxBottom>
                </GridBox>
              </Grid>
            </div>
          </InformationWrapper>
          <Line/>
        </InformationDiv>
        <div style={{display: "flex", justifyContent: "end", marginBottom: "100px", marginTop: "30px", gap: "20px"}}>
          <NextStep onClick={handleClick}>Previous</NextStep>
          <Link to={"/"}>
            <NextStep>Posting</NextStep>
          </Link>
        </div>
        </PostJobMiniWrapper>
      </PostJobWrapper>
    </PostJobContainer>
  )
}

export default JobBenefit