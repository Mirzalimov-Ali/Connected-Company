import React, { useState } from 'react'

import { AddSkillButton, EmploymentRight, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, JobCategoriesText, JobLocationSearchInput, JobTitleWrapperBox, JobTitleWrapperInput, Line, NextStep, PostJobContainer, PostJobMiniWrapper, PostJobWrapper, PriceBox, PriceWrapper, SalaryRight, Skill, Skills, SkillWrapper, StepTextWrapper, StepWrapper, StepWrapperMini, Title, VerticalLine } from './style'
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

import Krw from '../../assets/KRW-icon.png'
import searchIcon from '../../assets/search-icon.svg'


function formatNumber(value: any) {
  return value.toLocaleString();
}

const skillsData = [
  {
    id: 1,
    skill: "Graphic Design",
  },
  {
    id: 2,
    skill: "Communication",
  },
  {
    id: 3,
    skill: "Illustrator",
  }
]


function JobInformation() {
  const [value, setValue] = React.useState<number[]>([3000000, 7000000]);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setValue(newValue as number[]);
  };

  const [skillsList, setSkillsList] = useState(skillsData);
  const handleRemoveSkill = (id: number) => {
    setSkillsList(prev => prev.filter(skill => skill.id !== id));
  };

  return (
    <PostJobContainer>
      <ActivatedUserNavbar/>

      <PostJobWrapper>
        <PostJobMiniWrapper>

        
        <Title>Post a Job</Title>
        <StepWrapper>
          <StepWrapperMini>
          {/* Step 1 */}
          <InformationBox>
            <InformationCircle>
              <img src={InformationImg} alt="" />
            </InformationCircle>
            <InformationTextWrapper className='mobile-none-text'>
              <p>Step 1/3</p>
              <b>Job Information</b>
            </InformationTextWrapper>
          </InformationBox>

          <VerticalLine/>

          {/* Step 2  */}
          <InformationBox>
            <InformationCircle style={{background: "#E9EBFD"}}>
              <img src={jobDescription} alt="" />
            </InformationCircle>
            <InformationTextWrapper className='mobile-none-text'>
              <p style={{color: "#7D7D7D"}}>Step 2/3</p>
              <b style={{color: "#6C6C6C"}}>Job Description</b>
            </InformationTextWrapper>
          </InformationBox>

          <VerticalLine/>

          {/* Step 3 */}
          <InformationBox>
            <InformationCircle style={{background: "#E9EBFD"}}>
              <img src={benefits} alt="" />
            </InformationCircle>
            <InformationTextWrapper className='mobile-none-text'>
              <p style={{color: "#7D7D7D"}}>Step 3/3</p>
              <b style={{color: "#6C6C6C"}}>Benefit</b>
            </InformationTextWrapper>
          </InformationBox>

          </StepWrapperMini>
          <StepTextWrapper>
            <p>Step 1/3</p>
            <div />
            <b>Job Information</b>
          </StepTextWrapper>
        </StepWrapper>

        <Line style={{marginTop: "70px"}}/>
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
              <InformationTitle>Categories</InformationTitle>
              <InformationDesc>You can select multiple job <br /> categories</InformationDesc>
            </InformationWrapperLeft>
            <div>
              <JobCategoriesText>Select Job Categories</JobCategoriesText>
              <Select
                placeholder="Select Job Categories"
                indicator={<KeyboardArrowDown />}
                className='select'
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
              <InformationTitle>Type of Employment</InformationTitle>
              <InformationDesc>You can select multiple type of <br /> employment</InformationDesc>
            </InformationWrapperLeft>
            <EmploymentRight>
              <FormGroup className='grid'>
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
              <InformationTitle>Required Skills</InformationTitle>
              <InformationDesc>Add required skills for the job</InformationDesc>
            </InformationWrapperLeft>
            <SkillWrapper>
                <AddSkillButton><img src={plusIcon} alt="" />Add Skills</AddSkillButton>
                {/* <Skills>
                  <Skill><p>Graphic Design</p><img src={closeIcon} alt="" /></Skill>
                  <Skill><p>Communication</p><img src={closeIcon} alt="" /></Skill>
                  <Skill><p>Illustrator</p><img src={closeIcon} alt="" /></Skill>
                </Skills> */}

                <Skills>
                  {skillsList.map((data) => (
                    <Skill key={data.id}><p>{data.skill}</p><img src={closeIcon} alt="" onClick={() => handleRemoveSkill(data.id)}/></Skill>
                  ))}
                </Skills>
            </SkillWrapper>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Salary</InformationTitle>
              <InformationDesc>Please specify the estimated <br /> salary range for the role. *You <br /> can leave this blank</InformationDesc>
            </InformationWrapperLeft>

            <SalaryRight>
              <PriceWrapper>
                <PriceBox>
                  <span><img src={Krw} alt="" /></span>
                  <VerticalLine style={{height: "24px"}} className='tiny-line'/>
                  <p>{formatNumber(value[0])}</p>
                </PriceBox>
                <p style={{color: "#7C8493", fontFamily: "Pretendard-Regular"}}>to</p>
                <PriceBox>
                  <span><img src={Krw} alt="" /></span>
                  <VerticalLine style={{height: "24px"}}  className='tiny-line'/>
                  <p>{formatNumber(value[1])}</p>
                </PriceBox>
              </PriceWrapper>
              <Slider
                getAriaLabel={() => 'Salary range'}
                value={value}
                onChange={handleChange}
                valueLabelDisplay="auto"
                valueLabelFormat={formatNumber}
                getAriaValueText={formatNumber}
                min={0}
                max={10000000}
              />
            </SalaryRight>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Korean Language Skill</InformationTitle>
              <InformationDesc>You can select the level of language <br /> skill</InformationDesc>
            </InformationWrapperLeft>
            <EmploymentRight>
              <FormGroup className='grid'>
                <FormControlLabel control={<Checkbox />} label="Basic Korean" />
                <FormControlLabel control={<Checkbox />} label="Advanced" />
                <FormControlLabel control={<Checkbox />} label="Business" />
                <FormControlLabel control={<Checkbox />} label="Korean not important" sx={{width: "200px"}}/>
              </FormGroup>
            </EmploymentRight>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Location</InformationTitle>
              <InformationDesc>You can search the location of <br /> company</InformationDesc>
            </InformationWrapperLeft>
            <div style={{position: "relative"}}>
              <JobLocationSearchInput type='text' placeholder='Search'/>
              <img src={searchIcon} alt="" style={{position: "absolute", top: '15px', right: "10px"}}/>
            </div>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Time</InformationTitle>
              <InformationDesc>You can select the working time</InformationDesc>
            </InformationWrapperLeft>
            <div>
              <JobCategoriesText className='mobile-none-text'>Working hours</JobCategoriesText>
              <div style={{display: "flex", gap: "13px", alignItems: "center"}}>
                <Select
                  placeholder="To"
                  indicator={<KeyboardArrowDown />}
                  sx={{
                    width: 120,
                    height: 44,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value="7">7:00 AM</Option>
                  <Option value="8">8:00 AM</Option>
                  <Option value="9">9:00 AM</Option>
                  <Option value="10">10:00 AM</Option>
                  <Option value="11">11:00 AM</Option>
                  <Option value="12">12:00 AM</Option>
                  <Option value="13">1:00 PM</Option>
                  <Option value="14">2:00 PM</Option>
                  <Option value="15">3:00 PM</Option>
                  <Option value="16">4:00 PM</Option>
                  <Option value="17">5:00 PM</Option>
                  <Option value="18">6:00 PM</Option>
                  <Option value="19">7:00 PM</Option>
                  <Option value="20">8:00 PM</Option>
                  <Option value="21">9:00 PM</Option>
                  <Option value="22">10:00 PM</Option>
                  <Option value="23">11:00 PM</Option>
                  <Option value="24">12:00 PM</Option>
                  <Option value="25">1:00 AM</Option>
                  <Option value="26">2:00 AM</Option>
                  <Option value="27">3:00 AM</Option>
                  <Option value="28">4:00 AM</Option>
                  <Option value="29">5:00 AM</Option>
                  <Option value="30">6:00 AM</Option>
                </Select>

                <p>-</p>

                <Select
                  placeholder="From"
                  indicator={<KeyboardArrowDown />}
                  sx={{
                    width: 120,
                    height: 44,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value="7">7:00 AM</Option>
                  <Option value="8">8:00 AM</Option>
                  <Option value="9">9:00 AM</Option>
                  <Option value="10">10:00 AM</Option>
                  <Option value="11">11:00 AM</Option>
                  <Option value="12">12:00 AM</Option>
                  <Option value="13">1:00 PM</Option>
                  <Option value="14">2:00 PM</Option>
                  <Option value="15">3:00 PM</Option>
                  <Option value="16">4:00 PM</Option>
                  <Option value="17">5:00 PM</Option>
                  <Option value="18">6:00 PM</Option>
                  <Option value="19">7:00 PM</Option>
                  <Option value="20">8:00 PM</Option>
                  <Option value="21">9:00 PM</Option>
                  <Option value="22">10:00 PM</Option>
                  <Option value="23">11:00 PM</Option>
                  <Option value="24">12:00 PM</Option>
                  <Option value="25">1:00 AM</Option>
                  <Option value="26">2:00 AM</Option>
                  <Option value="27">3:00 AM</Option>
                  <Option value="28">4:00 AM</Option>
                  <Option value="29">5:00 AM</Option>
                  <Option value="30">6:00 AM</Option>
                </Select>
              </div>
              
            </div>
          </InformationWrapper>
        </InformationDiv>
        
        <div style={{display: "flex", justifyContent: "end", marginBottom: "100px", gap: "20px"}}>  
          <Link to={"/job-postings/step2"} style={{textDecoration: "none"}}>
            <NextStep>Next Step</NextStep>
          </Link>
        </div>
        </PostJobMiniWrapper>
      </PostJobWrapper>
    </PostJobContainer>
  )
}

export default JobInformation