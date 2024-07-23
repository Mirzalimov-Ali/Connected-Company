import React from 'react';
import { Container, FilterButton, Profile, SearchApplicantsInput, SeeApplicationButton, StageWrapper, TableRow, TableText, TotalApplicantsBottomText, TotalApplicantsBox, TotalApplicantsDiv, TotalApplicantsTopRight, TotalApplicantsWrapper, TotalApplicantsWrapperBottom, TotalApplicantsWrapperTop, TotalTableContainer, TotalText, Wrapper } from './style';
import { totalApplicantsMock } from '../mockData/totalApplicants';

import searchIcon from '../../assets/search-icon.svg';
import filterIcon from '../../assets/filter-icon.svg';

import ActivatedUserNavbar from '../home/activatedUserNavbar';

import Checkbox from '@mui/material/Checkbox';

import arrowsIcon from '../../assets/table-icon.svg';
import { Link } from 'react-router-dom';

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

function TotalApplicants() {
  const getStageColor = (stage: string) => {
    switch(stage) {
      case 'Inreview':
        return '#E3D3FB';
      case 'Applied':
        return '#CDE8BF';
      case 'Declined':
        return '#FECFCF';
      case 'Hired':
        return '#6E86FF';
      case 'Accepted':
        return '#CFE4FF';
      default:
        return '#FFFFFF'; // default rang
    }
  }

  return (
    <Container>
      <ActivatedUserNavbar/>
      <Wrapper>
        <TotalApplicantsWrapper>
          <TotalApplicantsWrapperTop>
            <TotalText>Total Applicants : {totalApplicantsMock.length}</TotalText>
            <TotalApplicantsTopRight>
              <div style={{display: "flex"}}>
                <SearchApplicantsInput type='text' style={{position: 'relative'}}/>
                <img src={searchIcon} alt="" style={{position: 'absolute', top: "277px", marginLeft: "10px"}}/>
              </div>
              <FilterButton>
                <img src={filterIcon} alt="" />
                <p>Filter</p>
              </FilterButton>
            </TotalApplicantsTopRight>
          </TotalApplicantsWrapperTop>

          <TotalApplicantsWrapperBottom>
            <TotalApplicantsDiv>
              <Checkbox {...label} />
              <TotalApplicantsBox>
                <TotalApplicantsBottomText>Full Name</TotalApplicantsBottomText>
                <img src={arrowsIcon} alt="" />
              </TotalApplicantsBox>
            </TotalApplicantsDiv>

            <TotalApplicantsBox className='level'>
              <TotalApplicantsBottomText>Level</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox className='stage'>
              <TotalApplicantsBottomText>Hiring Stage</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox className='date'>
              <TotalApplicantsBottomText>Applied Date</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox className='role'>
              <TotalApplicantsBottomText>Job Role</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>
          </TotalApplicantsWrapperBottom>
        </TotalApplicantsWrapper>

        <TotalTableContainer>
          {totalApplicantsMock.map((data, key) => (
            <TableRow key={key} style={{ background: key % 2 === 0 ? '#F8F8FD' : '#FFFFFF' }}>
              <TotalApplicantsDiv>
                <Checkbox {...label} />
                <Profile/>
                <TableText>{data.fullName}</TableText>
              </TotalApplicantsDiv>

              <TotalApplicantsBox className='level'>
                <TableText>{data.level}</TableText>
              </TotalApplicantsBox>

              <TotalApplicantsBox className='stage'>
                <StageWrapper style={{background: getStageColor(data.hiringStage)}}>
                  {data.hiringStage}
                </StageWrapper>
              </TotalApplicantsBox>

              <TotalApplicantsBox className='date'>
                <TableText>{data.appliedDate}</TableText>
              </TotalApplicantsBox>

              <TotalApplicantsBox className='role'>
                <TableText>{data.jobRole}</TableText>
              </TotalApplicantsBox>

              <Link to={`/user/${data.id}`} style={{textDecoration: "none"}}>
                <SeeApplicationButton>See Application</SeeApplicationButton>
              </Link>
              </TableRow>
          ))}
        </TotalTableContainer>
      </Wrapper>
    </Container>
  )
}

export default TotalApplicants;