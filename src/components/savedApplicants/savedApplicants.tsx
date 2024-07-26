import React, { useState } from 'react'
import { Container, RowBox, RowWrapper, Wrapper, WrapperTop } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'
import { FilterButton, MobileLevel, MobileTableRow, MobileTableRowDiv, MobileTableRowName, Profile, SearchApplicantsInput, SeeApplicationButton, StageWrapper, TableRow, TableText, TotalApplicantsBox, TotalApplicantsDiv, TotalApplicantsTopRight, TotalApplicantsWrapperTop, TotalTableContainer, TotalText } from '../totalApplicants/style'

import { totalApplicantsMock } from "../mockData/totalApplicants";
import filterIcon from "../../assets/filter-icon.svg";

import searchIcon from "../../assets/search-icon.svg";
import { StageInfoWrapper } from '../profile/style';
import { Link } from 'react-router-dom';

import Select, { selectClasses } from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';

import menuIcon from '../../assets/menu-img.svg'

interface Applicant {
    id: number;
    photo: string;
    fullName: string;
    level: string;
    hiringStage: string;
    appliedDate: string;
    jobRole: string;
}

const getStageColor = (stage: string): string => {
    switch (stage) {
      case "Inreview":
        return "#E3D3FB";
      case "Applied":
        return "#CDE8BF";
      case "Declined":
        return "#FECFCF";
      case "Hired":
        return "#6E86FF";
      case "Accepted":
        return "#CFE4FF";
      default:
        return "#FFFFFF"; // default rang
    }
  };

function SavedApplicants() {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [sortedApplicants, setSortedApplicants] =
    useState<Applicant[]>(totalApplicantsMock);
    const [sortConfig, setSortConfig] = useState<{ key: string; order: string }>({
        key: "",
        order: "",
    });

  return (
    <Container>
        <ActivatedUserNavbar/>

        <Wrapper>
            {/* <WrapperTop>
                <p>Helo</p>
            </WrapperTop> */}

          <TotalApplicantsWrapperTop style={{background: "#fff"}}>
            <TotalText>Saved Applicants : {totalApplicantsMock.length}</TotalText>
            <TotalApplicantsTopRight>
              <div style={{ display: "flex" }}>
                <Select
                    placeholder="Sort by..."
                    indicator={<KeyboardArrowDown />}
                    sx={{
                        width: 166,
                        [`& .${selectClasses.indicator}`]: {
                            transition: '0.5s',
                            [`&.${selectClasses.expanded}`]: {
                                transform: 'rotate(-180deg)',
                            },
                        },
                    }}
                    >
                    <Option value="Latest">Latest</Option>
                    <Option value="New">New</Option>
                </Select>
              </div>
              <FilterButton>
                <img src={filterIcon} alt="" />
                <p>Filter</p>
              </FilterButton>
            </TotalApplicantsTopRight>
          </TotalApplicantsWrapperTop>

          <TotalTableContainer style={{border: "none"}}>
          {sortedApplicants.map((data, key) => (
            <TableRow
              key={key}
              style={{ background: key % 2 === 1 ? "#F8F8FD" : "#FFFFFF" }}
            >
              <RowWrapper>
                <RowBox>

                <TotalApplicantsDiv>
                    <Profile />
                    <TableText className="name-none">{data.fullName}</TableText>
                </TotalApplicantsDiv>

                <TotalApplicantsBox className="level" style={{width: '200px'}}>
                    <TableText>{data.level}</TableText>
                </TotalApplicantsBox>

                <TotalApplicantsBox className="stage">
                    <StageWrapper
                    style={{ background: getStageColor(data.hiringStage) }}
                    >
                    {data.hiringStage}
                    </StageWrapper>
                </TotalApplicantsBox>

                <MobileTableRow>
                    <MobileTableRowName>{data.fullName}</MobileTableRowName>
                    <MobileTableRowDiv>
                    <MobileLevel>{data.level}</MobileLevel>
                    <StageWrapper
                    style={{ background: getStageColor(data.hiringStage) }}
                    >
                    {data.hiringStage}
                    </StageWrapper>
                    </MobileTableRowDiv>
                </MobileTableRow>
                </RowBox>

                <div style={{display: "flex", gap: '16px', marginRight: " 69px"}}>
                    <Link to={`/user/${data.id}`} style={{ textDecoration: "none" }}>
                        <SeeApplicationButton>Application</SeeApplicationButton>
                    </Link>
                    <img src={menuIcon} alt="" />
                </div>

              </RowWrapper>
            </TableRow>
          ))}
        </TotalTableContainer>
        </Wrapper>
    </Container>
  )
}

export default SavedApplicants
