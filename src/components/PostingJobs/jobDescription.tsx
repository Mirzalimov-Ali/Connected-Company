import React, { useState } from 'react'

import { AddSkillButton, EmploymentRight, InformationBox, InformationCircle, InformationDesc, InformationDiv, InformationTextWrapper, InformationTitle, InformationWrapper, InformationWrapperLeft, JobCategoriesText, JobTitleWrapperBox, JobTitleWrapperInput, Line, NextStep, PostJobContainer, PostJobMiniWrapper, PostJobWrapper, PriceBox, SalaryRight, Skill, Skills, SkillWrapper, StepTextWrapper, StepWrapper, StepWrapperMini, Title, VerticalLine } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'

import InformationImg from '../../assets/jobInformation-icon.svg'
import jobDescription from '../../assets/active-job-description-icon.svg'
import benefits from '../../assets/benefits-icon.svg'

import { Link, useNavigate } from 'react-router-dom'

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // import Quill styles


function JobDescription() {
//   Input
const [text, setText] = useState<string>(''); 
const [text2, setText2] = useState<string>(''); 
const [text3, setText3] = useState<string>(''); 
const [text4, setText4] = useState<string>(''); 
const [charCount, setCharCount] = useState<number>(0);

const handleChange1 = (value: string) => {
  const plainText = value.replace(/<[^>]*>?/gm, ''); // Remove HTML tags
  if (plainText.length <= 500) {
    setText(value);
    setCharCount(plainText.length);
  }
};

const handleChange2 = (value: string) => {
  const plainText = value.replace(/<[^>]*>?/gm, ''); // Remove HTML tags
  if (plainText.length <= 500) {
    setText2(value);
    setCharCount(plainText.length);
  }
};
const handleChange3 = (value: string) => {
  const plainText = value.replace(/<[^>]*>?/gm, ''); // Remove HTML tags
  if (plainText.length <= 500) {
    setText3(value);
    setCharCount(plainText.length);
  }
};

const handleChange4 = (value: string) => {
  const plainText = value.replace(/<[^>]*>?/gm, ''); // Remove HTML tags
  if (plainText.length <= 500) {
    setText4(value);
    setCharCount(plainText.length);
  }
};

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
            <InformationCircle style={{background: "#E9EBFD"}}>
              <img src={benefits} alt="" />
            </InformationCircle>
            <InformationTextWrapper className='mobile-none-text'>
              <p style={{color: "#7D7D7D"}}>Step 3/3</p>
              <b style={{color: "#6C6C6C"}}>Perks & Benefit</b>
            </InformationTextWrapper>
          </InformationBox>
          </StepWrapperMini>
          <StepTextWrapper>
            <p>Step 2/3</p>
            <div />
            <b>Job Description</b>
          </StepTextWrapper>
        </StepWrapper>

        <InformationDiv>
          <div>
            <InformationTitle>Details</InformationTitle>
            <InformationDesc>Add the description of the job, responsibilities, who you are, and nice-to-haves.</InformationDesc>
          </div>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Job Descriptions</InformationTitle>
              <InformationDesc>Job titles must be describe one <br /> position</InformationDesc>
            </InformationWrapperLeft>
            <JobTitleWrapperBox>
                <ReactQuill 
                    className='big-input'
                    value={text}
                    onChange={handleChange1}
                    modules={modules}
                    formats={formats}
                    placeholder="Enter job description"
                    style={{width: "680px", height: "152px"}}
                />
                <div className="editor-footer">
                    <InformationDesc>Maximum 500 characters</InformationDesc>
                    <span>{charCount} / 500</span>
                </div>
            </JobTitleWrapperBox>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Responsibilities</InformationTitle>
              <InformationDesc>Outline the core responsibilities of <br /> the position</InformationDesc>
            </InformationWrapperLeft>
            <JobTitleWrapperBox>
                <ReactQuill 
                    className='big-input'
                    value={text2}
                    onChange={handleChange2}
                    modules={modules}
                    formats={formats}
                    placeholder="Enter job responsibilities"
                    style={{width: "680px", height: "152px"}}
                />
                <div className="editor-footer">
                    <InformationDesc>Maximum 500 characters</InformationDesc>
                    <span>{charCount} / 500</span>
                </div>
            </JobTitleWrapperBox>
          </InformationWrapper>
          <Line/>

          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Who You Are</InformationTitle>
              <InformationDesc>Add your preferred candidates <br /> qualifications</InformationDesc>
            </InformationWrapperLeft>
            <JobTitleWrapperBox>
                <ReactQuill 
                    className='big-input'
                    value={text3}
                    onChange={handleChange3}
                    modules={modules}
                    formats={formats}
                    placeholder="Enter qualifications"
                    style={{width: "680px", height: "152px"}}
                />
                <div className="editor-footer">
                    <InformationDesc>Maximum 500 characters</InformationDesc>
                    <span>{charCount} / 500</span>
                </div>
            </JobTitleWrapperBox>
          </InformationWrapper>
          <Line/>
          
          <InformationWrapper>
            <InformationWrapperLeft>
              <InformationTitle>Nice-To-Haves</InformationTitle>
              <InformationDesc>Add nice-to-have skills and <br /> qualifications for the role to <br /> encourage a more diverse set of <br /> candidates to apply</InformationDesc>
            </InformationWrapperLeft>
            <JobTitleWrapperBox>
                <ReactQuill 
                    className='big-input'
                    value={text4}
                    onChange={handleChange4}
                    modules={modules}
                    formats={formats}
                    placeholder="Enter nice-to-haves"
                    style={{width: "680px", height: "152px"}}
                />
                <div className="editor-footer">
                    <InformationDesc>Maximum 500 characters</InformationDesc>
                    <span>{charCount} / 500</span>
                </div>
            </JobTitleWrapperBox>
          </InformationWrapper>
          <Line/>
        </InformationDiv>
        <div style={{display: "flex", justifyContent: "end", marginBottom: "100px", marginTop: "30px", gap: "20px"}}>
          <NextStep onClick={handleClick}>Previous</NextStep>
          <Link to={"/job-postings/step3"} style={{textDecoration: "none"}}>
            <NextStep>Next Step</NextStep>
          </Link>
        </div>
        </PostJobMiniWrapper>
      </PostJobWrapper>
    </PostJobContainer>
  )
}

const modules = {
    toolbar: [
      [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
      [{size: []}],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

const formats = [
'header', 'font', 'size',
'bold', 'italic', 'underline', 'strike', 'blockquote',
'list', 'bullet', 'indent',
'link', 'image'
];

export default JobDescription

