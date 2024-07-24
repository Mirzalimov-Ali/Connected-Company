import React from 'react';
import { RatingButton, Stage, StageBox, StageLineOne, StageText, StageWrapper } from './style';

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
  console.log("Current stage: ", data.hiringStage);

  const currentStage = data.hiringStage;
  return (
    <div>
      <StageLineOne>
        <h3>Current Stage</h3>
        <RatingButton>
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
            <path d="M16.3332 7.0835L10.4998 12.9168L4.6665 7.0835" stroke="#6E86FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Give Rating
        </RatingButton>
      </StageLineOne>

      <StageWrapper>
        <StageBox>
          <Stage style={{ background: currentStage === "Applied" ? "#6E86FF" : ""}}>
            <StageText style={{color: currentStage === "Applied" ? "#fff" : ""}}>Applied</StageText>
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
          <Stage style={{ background: (currentStage === "Hired" || currentStage === "Declined") ? "#6E86FF" : ""}}>
            <StageText style={{color: (currentStage === "Hired" || currentStage === "Declined") ? "#fff" : ""}}>Hired / Declined</StageText>
          </Stage>
        </StageBox>
      </StageWrapper>
    </div>
  );
}

export default HiringProgress;