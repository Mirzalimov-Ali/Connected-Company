import React from 'react'

import { AddSkillButton, EmploymentRight, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, JobCategoriesText, JobTitleWrapperBox, JobTitleWrapperInput, Line, NextStep, PostJobContainer, PostJobWrapper, PriceBox, SalaryRight, Skill, Skills, SkillWrapper, StepWrapper, Title, VerticalLine } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'

import InformationImg from '../../assets/jobInformation-icon.svg'
import jobDescription from '../../assets/job-description-icon.svg'
import benefits from '../../assets/benefits-icon.svg'

import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import Slider from '@mui/material/Slider';

import Select, { selectClasses } from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';

import plusIcon from '../../assets/plus-icon-blue.svg'
import closeIcon from '../../assets/close-icon.svg'
import { Link } from 'react-router-dom'


function valuetext(value: number) {
  return `${value}`;
}

function JobInformation() {
  const [value, setValue] = React.useState<number[]>([50, 70]);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number[]);
  };

  return (
    <PostJobContainer>
      <ActivatedUserNavbar/>

      <PostJobWrapper>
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
            <InformationCircle style={{background: "#E9EBFD"}}>
              <img src={jobDescription} alt="" />
            </InformationCircle>
            <InformationTextWrapper>
              <p style={{color: "#7D7D7D"}}>Step 2/3</p>
              <b style={{color: "#6C6C6C"}}>Job Description</b>
            </InformationTextWrapper>
          </InformationBox>

          <VerticalLine/>

          <InformationBox>
            <InformationCircle style={{background: "#E9EBFD"}}>
              <img src={benefits} alt="" />
            </InformationCircle>
            <InformationTextWrapper>
              <p style={{color: "#7D7D7D"}}>Step 3/3</p>
              <b style={{color: "#6C6C6C"}}>Benefits</b>
            </InformationTextWrapper>
          </InformationBox>
        </StepWrapper>

        <InformationDiv>
          <div>
            <InformationTitle>Basic Information</InformationTitle>
            <InformationDesc>This information will be displayed publicly</InformationDesc>
          </div>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Job Title</InformationTitle>
              <InformationDesc>Job titles must be describe one <br /> position</InformationDesc>
            </InformationWrapperLeft>
            <JobTitleWrapperBox>
              <JobTitleWrapperInput type='text' placeholder='e.g. Software Engineer'/>
              <InformationDesc style={{fontSize: "14px"}}>At least 80 characters</InformationDesc>
            </JobTitleWrapperBox>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Type of Employment</InformationTitle>
              <InformationDesc>You can select multiple type of <br /> employment</InformationDesc>
            </InformationWrapperLeft>
            <EmploymentRight>
              <FormGroup>
                <FormControlLabel control={<Checkbox />} label="Full-Time" />
                <FormControlLabel control={<Checkbox />} label="Part-Time" />
                <FormControlLabel control={<Checkbox />} label="Internship" />
                <FormControlLabel control={<Checkbox />} label="Contract" />
              </FormGroup>
            </EmploymentRight>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Salary</InformationTitle>
              <InformationDesc>Please specify the estimated <br /> salary range for the role. *You <br /> can leave this blank</InformationDesc>
            </InformationWrapperLeft>
            <SalaryRight>
              <div style={{display: "flex", gap:"80px", alignItems: "center", padding: "0 24px"}}>
                <PriceBox>
                  <span>$</span>
                  <VerticalLine style={{height: "24px"}}/>
                  <p>{value[0]}</p>
                </PriceBox>
                <p style={{color: "#7C8493", fontFamily: "Pretendard-Regular"}}>to</p>
                <PriceBox>
                  <span>$</span>
                  <VerticalLine style={{height: "24px"}}/>
                  <p>{value[1]}</p>
                </PriceBox>
              </div>
              <Slider
                getAriaLabel={() => 'Salary range'}
                value={value}
                onChange={handleChange}
                valueLabelDisplay="auto"
                getAriaValueText={valuetext}
                min={0}
                max={35000}
              />
            </SalaryRight>
          </InformationWrapper>
          <Line/>
          
          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Categories</InformationTitle>
              <InformationDesc>You can select multiple job <br /> categories</InformationDesc>
            </InformationWrapperLeft>
            <div>
              <JobCategoriesText>Select Job Categories</JobCategoriesText>
              <Select
                placeholder="Select Job Categories"
                indicator={<KeyboardArrowDown />}
                sx={{
                  width: 240,
                  [`& .${selectClasses.indicator}`]: {
                    transition: '0.2s',
                    [`&.${selectClasses.expanded}`]: {
                      transform: 'rotate(-180deg)',
                    },
                  },
                }}
              >
              <Option value="Developer">Developer</Option>
              <Option value="Education">Education</Option>
              <Option value="Government">Government</Option>
              <Option value="HealthCare">Health care</Option>
            </Select>
            </div>
          </InformationWrapper>
          <Line/>
          
          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Required Skills</InformationTitle>
              <InformationDesc>Add required skills for the job</InformationDesc>
            </InformationWrapperLeft>
            <SkillWrapper>
                <AddSkillButton><img src={plusIcon} alt="" />Add Skills</AddSkillButton>
                <Skills>
                  <Skill><p>Graphic Design</p><img src={closeIcon} alt="" /></Skill>
                  <Skill><p>Communication</p><img src={closeIcon} alt="" /></Skill>
                  <Skill><p>Illustrator</p><img src={closeIcon} alt="" /></Skill>
                </Skills>
            </SkillWrapper>
          </InformationWrapper>
          <Line/>
        </InformationDiv>
        <div style={{display: "flex", justifyContent: "end", marginBottom: "100px"}}>
          <Link to={"/job-postings/step2"}>
            <NextStep>Next Step</NextStep>
          </Link>
        </div>
      </PostJobWrapper>
    </PostJobContainer>
  )
}

export default JobInformation
