import React from 'react';
import { InterviewStatus, NextButton, P, RatingButton, Stage, StageBox, StageInfoText, StageInfoWrapper, StageLineOne, StageText, StageWrapper } from './style';
import { Link } from 'react-router-dom';

interface Employee {
  id: number;
  fullName: string;
  level: string;
  hiringStage: string;
  appliedDate: string;
  jobRole: string;
}

interface HiringProgressProps {
  data: Employee;
}

function HiringProgress({ data }: HiringProgressProps) {
  const currentStage = data.hiringStage;


  const stages = ["Applied", "Accepted", "Interview", "Hired", "Declined"];

  const currentStageIndex = stages.indexOf(currentStage);
  
  return (
    <div>
      <StageLineOne>
        <h3>Current Stage</h3>
        <RatingButton>
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
            <path d="M16.3332 7.0835L10.4998 12.9168L4.6665 7.0835" stroke="#6E86FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Choose Status
        </RatingButton>
      </StageLineOne>

      <StageWrapper>
        <StageBox>
          <Stage className='left-none' style={{ background: currentStage === "Applied" ? "#6E86FF" : ""}}>
            <StageText className='left-none' style={{color: currentStage === "Applied" ? "#fff" : ""}}>Applied</StageText>
          </Stage>
        </StageBox>

        <StageBox>
          <Stage style={{ background: currentStage === "Accepted" ? "#6E86FF" : ""}}>
            <StageText style={{color: currentStage === "Accepted" ? "#fff" : ""}}>Accepted</StageText>
          </Stage>
        </StageBox>

        <StageBox>
          <Stage style={{ background: currentStage === "Inreview" ? "#6E86FF" : ""}}>
            <StageText style={{color: currentStage === "Inreview" ? "#fff" : ""}}>Interview</StageText>
          </Stage>
        </StageBox>

        <StageBox>
          <Stage className='right-none' style={{ background: (currentStage === "Hired" || currentStage === "Declined") ? "#6E86FF" : ""}}>
            <StageText className='right-none' style={{color: (currentStage === "Hired" || currentStage === "Declined") ? "#fff" : ""}}>Hired / Declined</StageText>
          </Stage>
        </StageBox>
      </StageWrapper>

      <StageInfoText>Stage Info</StageInfoText>

      <StageInfoWrapper style={{marginBottom: "16px"}}>
        <div style={{width: "267px"}}>
          <P>Interview Date</P>
          <b>10 - 13 July 2024</b>
        </div>
        <div>
          <P>Interview Status</P>
          <InterviewStatus>On Progress</InterviewStatus>
        </div>
      </StageInfoWrapper>

      <StageInfoWrapper>
        <div>
          <P>Interview Location</P>
          <b>Silver Crysta Room, Nomad Office <br />
          3517 W. Gray St. Utica, <br /> Pennsylvania 57867</b>
        </div>
        <div>
          <P>Assigned to</P>
        </div>
      </StageInfoWrapper>

      <NextButton>Move To Next Step</NextButton>
      </div>
  );
}

export default HiringProgress;