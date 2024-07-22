import React, { useState } from 'react'

import { AddSkillButton, ConditionBox, ConditionsWrapper, EmploymentRight, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, JobCategoriesText, JobLocationSearchInput, JobTitleWrapperBox, JobTitleWrapperInput, Line, NextStep, PostJobContainer, PostJobMiniWrapper, PostJobWrapper, PriceBox, PriceWrapper, RadioWrapper, SalaryRight, SelectLabel, SelectWrapper, Skill, Skills, SkillWrapper, StepTextWrapper, StepWrapper, StepWrapperMini, Title, VerticalLine, WorkingConditionsWrapper, WorkingConditionWrapperBottom } from './style'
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
          
          {/* type of employment */}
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

          <WorkingConditionsWrapper>
            <div>
              <InformationTitle>Working conditions</InformationTitle>
              <InformationDesc>You can select the suitable <br /> working condition of company</InformationDesc>
            </div>
            <WorkingConditionWrapperBottom>
              <SelectWrapper>
                <SelectLabel htmlFor='working_days'>Working days</SelectLabel>
                <Select
                  placeholder="5 days a week"
                  indicator={<KeyboardArrowDown />}
                  className='select'
                  sx={{
                    width: 237,
                    height: 50,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                <Option value="everyday">Everyday</Option>
                <Option value="6days">6 days a week</Option>
                <Option value="5days">5 days a week</Option>
                <Option value="4days">4 days a week</Option>
                <Option value="3days">3 days a week</Option>
                <Option value="2days">2 days a week</Option>
                <Option value="1days">1 days a week</Option>
              </Select>
              </SelectWrapper>

              <SelectWrapper>
                <SelectLabel htmlFor='working_hours'>Working hours</SelectLabel>
                <div>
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
              </SelectWrapper>

              <RadioWrapper>
                <input type="radio" name="working_hours_negotiable" id="negotiable" />
                <label htmlFor="negotiable">Working hours are negotiable</label>
              </RadioWrapper>
            </WorkingConditionWrapperBottom>
          </WorkingConditionsWrapper>
          <Line/>

          {/* Required skills */}
          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Required Skills</InformationTitle>
              <InformationDesc>Add required skills for the job</InformationDesc>
            </InformationWrapperLeft>
            <SkillWrapper>
                <AddSkillButton><img src={plusIcon} alt="" />Add Skills</AddSkillButton>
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
              <InformationTitle>Preferential conditions</InformationTitle>
              <InformationDesc>You can add qualifications for <br /> your preferred employees</InformationDesc>
            </InformationWrapperLeft>
            <ConditionsWrapper>
              <ConditionBox>
                <label htmlFor="visa">Visa</label>
                <Select
                  placeholder="Select Visa Type"
                  indicator={<KeyboardArrowDown />}
                  className='select'
                  sx={{
                    width: 170,
                    height: 50,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value="C-3-1">C-3-1</Option>
                  <Option value="C-3-2">C-3-2</Option>
                  <Option value="C-3-4">C-3-4</Option>
                  <Option value="D-2">D-2</Option>
                  <Option value="D-4">D-4</Option>
                  <Option value="E-1">E-1</Option>
                  <Option value="E-2">E-2</Option>
                  <Option value="E-3">E-3</Option>
                  <Option value="E-4">E-4</Option>
                  <Option value="E-5">E-5</Option>
                  <Option value="E-6">E-6</Option>
                  <Option value="E-7">E-7</Option>
                  <Option value="H-1">H-1</Option>
                  <Option value="D-8">D-8</Option>
                  <Option value="D-9">D-9</Option>
                  <Option value="F-2">F-2</Option>
                  <Option value="F-3">F-3</Option>
                  <Option value="F-4">F-4</Option>
                  <Option value="F-5">F-5</Option>
                  <Option value="F-6">F-6</Option>
                  <Option value="H-2">H-2</Option>
                </Select>
              </ConditionBox>

              <ConditionBox>
                <label htmlFor="Gender">Gender</label>
                <Select
                  placeholder="Select Gender"
                  indicator={<KeyboardArrowDown />}
                  className='select'
                  sx={{
                    width: 151,
                    height: 50,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value={"male"}>Male</Option>
                  <Option value={"female"}>Female</Option>
                </Select>
              </ConditionBox>

              <ConditionBox>
                <label htmlFor="Nationality">Nationality</label>
                <Select
                  placeholder="Select Nationality"
                  indicator={<KeyboardArrowDown />}
                  className='select'
                  sx={{
                    width: 174,
                    height: 50,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value="AFG">Afghan</Option>
                  <Option value="ALB">Albanian</Option>
                  <Option value="DZA">Algerian</Option>
                  <Option value="AND">Andorran</Option>
                  <Option value="AGO">Angolan</Option>
                  <Option value="ATG">Antiguan and Barbudan</Option>
                  <Option value="ARG">Argentine</Option>
                  <Option value="ARM">Armenian</Option>
                  <Option value="AUS">Australian</Option>
                  <Option value="AUT">Austrian</Option>
                  <Option value="AZE">Azerbaijani</Option>
                  <Option value="BHS">Bahamian</Option>
                  <Option value="BHR">Bahraini</Option>
                  <Option value="BGD">Bangladeshi</Option>
                  <Option value="BRB">Barbadian</Option>
                  <Option value="BLR">Belarusian</Option>
                  <Option value="BEL">Belgian</Option>
                  <Option value="BLZ">Belizean</Option>
                  <Option value="BEN">Beninese</Option>
                  <Option value="BTN">Bhutanese</Option>
                  <Option value="BOL">Bolivian</Option>
                  <Option value="BIH">Bosnian and Herzegovinian</Option>
                  <Option value="BWA">Botswanan</Option>
                  <Option value="BRA">Brazilian</Option>
                  <Option value="BRN">Bruneian</Option>
                  <Option value="BGR">Bulgarian</Option>
                  <Option value="BFA">Burkinabe</Option>
                  <Option value="BDI">Burundian</Option>
                  <Option value="CPV">Cabo Verdean</Option>
                  <Option value="KHM">Cambodian</Option>
                  <Option value="CMR">Cameroonian</Option>
                  <Option value="CAN">Canadian</Option>
                  <Option value="CAF">Central African</Option>
                  <Option value="TCD">Chadian</Option>
                  <Option value="CHL">Chilean</Option>
                  <Option value="CHN">Chinese</Option>
                  <Option value="COL">Colombian</Option>
                  <Option value="COM">Comoran</Option>
                  <Option value="COG">Congolese (Congo-Brazzaville)</Option>
                  <Option value="COD">Congolese (Congo-Kinshasa)</Option>
                  <Option value="CRI">Costa Rican</Option>
                  <Option value="HRV">Croatian</Option>
                  <Option value="CUB">Cuban</Option>
                  <Option value="CYP">Cypriot</Option>
                  <Option value="CZE">Czech</Option>
                  <Option value="DNK">Danish</Option>
                  <Option value="DJI">Djiboutian</Option>
                  <Option value="DMA">Dominican</Option>
                  <Option value="DOM">Dominican</Option>
                  <Option value="ECU">Ecuadorian</Option>
                  <Option value="EGY">Egyptian</Option>
                  <Option value="SLV">Salvadoran</Option>
                  <Option value="GNQ">Equatoguinean</Option>
                  <Option value="ERI">Eritrean</Option>
                  <Option value="EST">Estonian</Option>
                  <Option value="SWZ">Eswatini</Option>
                  <Option value="ETH">Ethiopian</Option>
                  <Option value="FJI">Fijian</Option>
                  <Option value="FIN">Finnish</Option>
                  <Option value="FRA">French</Option>
                  <Option value="GAB">Gabonese</Option>
                  <Option value="GMB">Gambian</Option>
                  <Option value="GEO">Georgian</Option>
                  <Option value="DEU">German</Option>
                  <Option value="GHA">Ghanaian</Option>
                  <Option value="GRC">Greek</Option>
                  <Option value="GRD">Grenadian</Option>
                  <Option value="GTM">Guatemalan</Option>
                  <Option value="GIN">Guinean</Option>
                  <Option value="GNB">Bissau-Guinean</Option>
                  <Option value="GUY">Guyanese</Option>
                  <Option value="HTI">Haitian</Option>
                  <Option value="HND">Honduran</Option>
                  <Option value="HUN">Hungarian</Option>
                  <Option value="ISL">Icelandic</Option>
                  <Option value="IND">Indian</Option>
                  <Option value="IDN">Indonesian</Option>
                  <Option value="IRN">Iranian</Option>
                  <Option value="IRQ">Iraqi</Option>
                  <Option value="IRL">Irish</Option>
                  <Option value="ISR">Israeli</Option>
                  <Option value="ITA">Italian</Option>
                  <Option value="CIV">Ivorian</Option>
                  <Option value="JAM">Jamaican</Option>
                  <Option value="JPN">Japanese</Option>
                  <Option value="JOR">Jordanian</Option>
                  <Option value="KAZ">Kazakh</Option>
                  <Option value="KEN">Kenyan</Option>
                  <Option value="KIR">Kiribati</Option>
                  <Option value="KWT">Kuwaiti</Option>
                  <Option value="KGZ">Kyrgyzstani</Option>
                  <Option value="LAO">Lao</Option>
                  <Option value="LVA">Latvian</Option>
                  <Option value="LBN">Lebanese</Option>
                  <Option value="LSO">Basotho</Option>
                  <Option value="LBR">Liberian</Option>
                  <Option value="LBY">Libyan</Option>
                  <Option value="LIE">Liechtenstein</Option>
                  <Option value="LTU">Lithuanian</Option>
                  <Option value="LUX">Luxembourgish</Option>
                  <Option value="MDG">Malagasy</Option>
                  <Option value="MWI">Malawian</Option>
                  <Option value="MYS">Malaysian</Option>
                  <Option value="MDV">Maldivian</Option>
                  <Option value="MLI">Malian</Option>
                  <Option value="MLT">Maltese</Option>
                  <Option value="MHL">Marshallese</Option>
                  <Option value="MRT">Mauritanian</Option>
                  <Option value="MUS">Mauritian</Option>
                  <Option value="MEX">Mexican</Option>
                  <Option value="FSM">Micronesian</Option>
                  <Option value="MDA">Moldovan</Option>
                  <Option value="MCO">Monacan</Option>
                  <Option value="MNG">Mongolian</Option>
                  <Option value="MNE">Montenegrin</Option>
                  <Option value="MAR">Moroccan</Option>
                  <Option value="MOZ">Mozambican</Option>
                  <Option value="MMR">Myanmar</Option>
                  <Option value="NAM">Namibian</Option>
                  <Option value="NRU">Nauruan</Option>
                  <Option value="NPL">Nepalese</Option>
                  <Option value="NLD">Dutch</Option>
                  <Option value="NZL">New Zealand</Option>
                  <Option value="NIC">Nicaraguan</Option>
                  <Option value="NER">Nigerien</Option>
                  <Option value="NGA">Nigerian</Option>
                  <Option value="PRK">North Korean</Option>
                  <Option value="MKD">Macedonian</Option>
                  <Option value="NOR">Norwegian</Option>
                  <Option value="OMN">Omani</Option>
                  <Option value="PAK">Pakistani</Option>
                  <Option value="PLW">Palauan</Option>
                  <Option value="PAN">Panamanian</Option>
                  <Option value="PNG">Papua New Guinean</Option>
                  <Option value="PRY">Paraguayan</Option>
                  <Option value="PER">Peruvian</Option>
                  <Option value="PHL">Philippine</Option>
                  <Option value="POL">Polish</Option>
                  <Option value="PRT">Portuguese</Option>
                  <Option value="QAT">Qatari</Option>
                  <Option value="ROU">Romanian</Option>
                  <Option value="RUS">Russian</Option>
                  <Option value="RWA">Rwandan</Option>
                  <Option value="KNA">Kittitian and Nevisian</Option>
                  <Option value="LCA">Saint Lucian</Option>
                  <Option value="VCT">Saint Vincentian</Option>
                  <Option value="WSM">Samoan</Option>
                  <Option value="SMR">Sammarinese</Option>
                  <Option value="STP">Sao Tomean</Option>
                  <Option value="SAU">Saudi Arabian</Option>
                  <Option value="SEN">Senegalese</Option>
                  <Option value="SRB">Serbian</Option>
                  <Option value="SYC">Seychellois</Option>
                  <Option value="SLE">Sierra Leonean</Option>
                  <Option value="SGP">Singaporean</Option>
                  <Option value="SVK">Slovak</Option>
                  <Option value="SVN">Slovene</Option>
                  <Option value="SLB">Solomon Islander</Option>
                  <Option value="SOM">Somali</Option>
                  <Option value="ZAF">South African</Option>
                  <Option value="KOR">South Korean</Option>
                  <Option value="SSD">South Sudanese</Option>
                  <Option value="ESP">Spanish</Option>
                  <Option value="LKA">Sri Lankan</Option>
                  <Option value="SDN">Sudanese</Option>
                  <Option value="SUR">Surinamese</Option>
                  <Option value="SWE">Swedish</Option>
                  <Option value="CHE">Swiss</Option>
                  <Option value="SYR">Syrian</Option>
                  <Option value="TWN">Taiwanese</Option>
                  <Option value="TJK">Tajikistani</Option>
                  <Option value="TZA">Tanzanian</Option>
                  <Option value="THA">Thai</Option>
                  <Option value="TLS">Timorese</Option>
                  <Option value="TGO">Togolese</Option>
                  <Option value="TON">Tongan</Option>
                  <Option value="TTO">Trinidadian and Tobagonian</Option>
                  <Option value="TUN">Tunisian</Option>
                  <Option value="TUR">Turkish</Option>
                  <Option value="TKM">Turkmen</Option>
                  <Option value="TUV">Tuvaluan</Option>
                  <Option value="UGA">Ugandan</Option>
                  <Option value="UKR">Ukrainian</Option>
                  <Option value="ARE">Emirati</Option>
                  <Option value="GBR">British</Option>
                  <Option value="USA">American</Option>
                  <Option value="URY">Uruguayan</Option>
                  <Option value="UZB">Uzbekistani</Option>
                  <Option value="VUT">Vanuatuan</Option>
                  <Option value="VEN">Venezuelan</Option>
                  <Option value="VNM">Vietnamese</Option>
                  <Option value="YEM">Yemeni</Option>
                  <Option value="ZMB">Zambian</Option>
                  <Option value="ZWE">Zimbabwean</Option>

                </Select>
              </ConditionBox>

              <ConditionBox>
                <label htmlFor="Age">Age</label>
                <Select
                  placeholder="Select an Age"
                  indicator={<KeyboardArrowDown />}
                  className='select'
                  sx={{
                    width: 151,
                    height: 50,
                    [`& .${selectClasses.indicator}`]: {
                      transition: '0.2s',
                      [`&.${selectClasses.expanded}`]: {
                        transform: 'rotate(-180deg)',
                      },
                    },
                  }}
                >
                  <Option value="7">7</Option>
                  <Option value="8">8</Option>
                  <Option value="9">9</Option>
                  <Option value="10">10</Option>
                  <Option value="11">11</Option>
                  <Option value="12">12</Option>
                  <Option value="13">13</Option>
                  <Option value="14">14</Option>
                  <Option value="15">15</Option>
                  <Option value="16">16</Option>
                  <Option value="17">17</Option>
                  <Option value="18">18</Option>
                  <Option value="19">19</Option>
                  <Option value="20">20</Option>
                  <Option value="21">21</Option>
                  <Option value="22">22</Option>
                  <Option value="23">23</Option>
                  <Option value="24">24</Option>
                  <Option value="25">25</Option>
                  <Option value="26">26</Option>
                  <Option value="27">27</Option>
                  <Option value="28">28</Option>
                  <Option value="29">29</Option>
                  <Option value="30">30</Option>
                  <Option value="31">31</Option>
                  <Option value="32">32</Option>
                  <Option value="33">33</Option>
                  <Option value="34">34</Option>
                  <Option value="35">35</Option>
                  <Option value="36">36</Option>
                  <Option value="37">37</Option>
                  <Option value="38">38</Option>
                  <Option value="39">39</Option>
                  <Option value="40">40</Option>
                  <Option value="41">41</Option>
                  <Option value="42">42</Option>
                  <Option value="43">43</Option>
                  <Option value="44">44</Option>
                  <Option value="45">45</Option>
                  <Option value="46">46</Option>
                  <Option value="47">47</Option>
                  <Option value="48">48</Option>
                  <Option value="49">49</Option>
                  <Option value="50">50</Option>
                  <Option value="51">51</Option>
                  <Option value="52">52</Option>
                  <Option value="53">53</Option>
                  <Option value="54">54</Option>
                  <Option value="55">55</Option>
                  <Option value="56">56</Option>
                  <Option value="57">57</Option>
                  <Option value="58">58</Option>
                  <Option value="59">59</Option>
                  <Option value="60">60</Option>
                  <Option value="61">61</Option>
                  <Option value="62">62</Option>
                  <Option value="63">63</Option>
                  <Option value="64">64</Option>
                  <Option value="65">65</Option>
                  <Option value="66">66</Option>
                  <Option value="67">67</Option>
                  <Option value="68">68</Option>
                  <Option value="69">69</Option>
                  <Option value="70">70</Option>
                  <Option value="71">71</Option>
                  <Option value="72">72</Option>
                  <Option value="73">73</Option>
                  <Option value="74">74</Option>
                  <Option value="75">75</Option>
                  <Option value="76">76</Option>
                  <Option value="77">77</Option>
                  <Option value="78">78</Option>
                  <Option value="79">79</Option>
                  <Option value="80">80</Option>
                  <Option value="81">81</Option>
                  <Option value="82">82</Option>
                  <Option value="83">83</Option>
                  <Option value="84">84</Option>
                  <Option value="85">85</Option>
                  <Option value="86">86</Option>
                  <Option value="87">87</Option>
                  <Option value="88">88</Option>
                  <Option value="89">89</Option>
                  <Option value="90">90</Option>
                  <Option value="91">91</Option>
                  <Option value="92">92</Option>
                  <Option value="93">93</Option>
                  <Option value="94">94</Option>
                  <Option value="95">95</Option>
                  <Option value="96">96</Option>
                  <Option value="97">97</Option>
                  <Option value="98">98</Option>
                  <Option value="99">99</Option>
                  <Option value="100">100</Option>
                </Select>
              </ConditionBox>
            </ConditionsWrapper>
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