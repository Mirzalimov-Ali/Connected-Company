import React, { useState } from 'react';
import { AddBenefitButton, CloseIcon, Grid, GridBox, GridBoxBottom, GridBoxTop, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, Line, NextStep, PostJobContainer, PostJobMiniWrapper, PostJobWrapper, SalaryRight, StepTextWrapper, StepWrapper, StepWrapperMini, Title, VerticalLine, WorkingImg, WorkingImgWrapper } from './style';
import ActivatedUserNavbar from '../home/activatedUserNavbar';
import InformationImg from '../../assets/jobInformation-icon.svg';
import jobDescription from '../../assets/active-job-description-icon.svg';
import benefits from '../../assets/active-job-description-icon.svg';
import { Link, useNavigate } from 'react-router-dom';
import plusIcon from '../../assets/plus-icon-blue.svg';
import HealthIcon from '../../assets/Health-icon.svg';
import vacationIcon from '../../assets/vacation-icon.svg';
import developmentIcon from '../../assets/development-icon.svg';
import closeIcon from '../../assets/close-icon-black.svg';
import { ButtonWrapper, EditButton, SpaceBetween } from '../companyProfile/style';

import edit from '../../assets/edit-icon.svg'
import plus from '../../assets/blue-add-icon.svg'

import workingImg from '../../assets/working-img-2.png'
import workingImg2 from '../../assets/working-img.png'


const benefitsData = [
  {
    id: 1,
    img: HealthIcon,
    title: 'Full Healthcare',
    description: 'We believe in thriving communities and that starts with our team being happy and healthy.'
  },
  {
    id: 2,
    img: vacationIcon,
    title: 'Unlimited Vacation',
    description: 'We believe you should have a flexible schedule that makes space for family, wellness, and fun.'
  },
  {
    id: 3,
    img: developmentIcon,
    title: 'Skill Development',
    description: 'We believe in always learning and leveling up our skills. Whether it\'s a conference or online course.'
  }
];

function JobBenefit() {
  const navigate = useNavigate();
  const [benefitsList, setBenefitsList] = useState(benefitsData);

  const handleRemoveBenefit = (id: number) => {
    setBenefitsList(prev => prev.filter(benefit => benefit.id !== id));
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    navigate(-1);
  };

  return (
    <PostJobContainer>
      <ActivatedUserNavbar />

      <PostJobWrapper>
        <PostJobMiniWrapper>

          <Title>Post a Job</Title>
          <StepWrapper>
            <StepWrapperMini>
            <InformationBox>
              <InformationCircle>
                <img src={InformationImg} alt="" />
              </InformationCircle>
              <InformationTextWrapper className='mobile-none-text'>
                <p>Step 1/3</p>
                <b>Job Information</b>
              </InformationTextWrapper>
            </InformationBox>

            <VerticalLine />

            <InformationBox>
              <InformationCircle style={{ background: "#C4DFDD" }}>
                <img src={jobDescription} alt="" style={{ fill: "black" }} />
              </InformationCircle>
              <InformationTextWrapper className='mobile-none-text'>
                <p>Step 2/3</p>
                <b>Job Description</b>
              </InformationTextWrapper>
            </InformationBox>

            <VerticalLine />

            <InformationBox>
              <InformationCircle style={{ background: "#E3D3FB" }}>
                <img src={benefits} alt="" />
              </InformationCircle>
              <InformationTextWrapper>
                <p>Step 3/3</p>
                <b>Benefit</b>
              </InformationTextWrapper>
            </InformationBox>
            </StepWrapperMini>
            
            <StepTextWrapper>
              <p>Step 3/3</p>
              <div />
              <b>Job Benefits</b>
            </StepTextWrapper>
          </StepWrapper>

          <InformationDiv>
            <div>
              <InformationTitle>Basic Information</InformationTitle>
              <InformationDesc>List out your top benefits.</InformationDesc>
            </div>
            <Line />

            <InformationWrapper>
              <InformationWrapperLeft>
                <InformationTitle>Benefits</InformationTitle>
                <InformationDesc>Encourage more people to apply by <br /> sharing the attractive rewards and <br /> benefits you offer your employees</InformationDesc>
              </InformationWrapperLeft>
              <div>
                <AddBenefitButton><img src={plusIcon} alt="" />Add Benefit</AddBenefitButton>
                <Grid>
                  {benefitsList.map(benefit => (
                    <GridBox key={benefit.id}>
                      <GridBoxTop>
                        <img src={benefit.img} alt={benefit.title} />
                        <CloseIcon src={closeIcon} alt="close" onClick={() => handleRemoveBenefit(benefit.id)} />
                      </GridBoxTop>
                      <GridBoxBottom>
                        <b>{benefit.title}</b>
                        <p>{benefit.description}</p>
                      </GridBoxBottom>
                    </GridBox>
                  ))}
                </Grid>
              </div>
            </InformationWrapper>
            <Line />

            <WorkingImgWrapper>
              <SpaceBetween>
                <h3>Working at URconnection</h3>
                <ButtonWrapper>
                  <EditButton><img src={plus} alt="" /></EditButton>
                  <EditButton><img src={edit} alt="" /></EditButton>
                </ButtonWrapper>
              </SpaceBetween>
              <WorkingImg>
                <img src={workingImg} alt="" />
                <img src={workingImg2} alt="" />
                <img src={workingImg} alt="" />
                <img src={workingImg2} alt="" />
                <img src={workingImg} alt="" />
                <img src={workingImg2} alt="" />
              </WorkingImg>
            </WorkingImgWrapper>


          </InformationDiv>
          <div style={{ display: "flex", justifyContent: "end", marginBottom: "100px", marginTop: "30px", gap: "20px" }}>
            <NextStep onClick={handleClick}>Previous</NextStep>
            <Link to={"/"} style={{ textDecoration: "none" }}>
              <NextStep>Posting</NextStep>
            </Link>
          </div>
        </PostJobMiniWrapper>
      </PostJobWrapper>
    </PostJobContainer>
  );
}

export default JobBenefit;