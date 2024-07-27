// import React, { useState, useEffect } from 'react';
// import { Container, FilterButton, Profile, SearchApplicantsInput, SeeApplicationButton, StageWrapper, TableRow, TableText, TotalApplicantsBottomText, TotalApplicantsBox, TotalApplicantsDiv, TotalApplicantsTopRight, TotalApplicantsWrapper, TotalApplicantsWrapperBottom, TotalApplicantsWrapperTop, TotalTableContainer, TotalText, Wrapper } from './style';
// import { totalApplicantsMock } from '../mockData/totalApplicants';

// import searchIcon from '../../assets/search-icon.svg';
// import filterIcon from '../../assets/filter-icon.svg';

// import ActivatedUserNavbar from '../home/activatedUserNavbar';

// import Checkbox from '@mui/material/Checkbox';

// import arrowsIcon from '../../assets/table-icon.svg';
// import { Link } from 'react-router-dom';

// const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

// interface Applicant {
//   id: number;
//   photo: string;
//   fullName: string;
//   level: string;
//   hiringStage: string;
//   appliedDate: string;
//   jobRole: string;
// }

// const getStageColor = (stage: string): string => {
//   switch(stage) {
//     case 'Inreview':
//       return '#E3D3FB';
//     case 'Applied':
//       return '#CDE8BF';
//     case 'Declined':
//       return '#FECFCF';
//     case 'Hired':
//       return '#6E86FF';
//     case 'Accepted':
//       return '#CFE4FF';
//     default:
//       return '#FFFFFF'; // default rang
//   }
// }

// const sortApplicants = (applicants: Applicant[], key: keyof Applicant, order: string): Applicant[] => {
//   return [...applicants].sort((a, b) => {
//     if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
//     if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
//     return 0;
//   });
// }

// const sortLevels = (applicants: Applicant[], order: string): Applicant[] => {
//   const levelOrder = ['Entry', 'Middle', 'Senior', 'Director'];
//   return [...applicants].sort((a, b) => {
//     if (levelOrder.indexOf(a.level) < levelOrder.indexOf(b.level)) return order === 'asc' ? -1 : 1;
//     if (levelOrder.indexOf(a.level) > levelOrder.indexOf(b.level)) return order === 'asc' ? 1 : -1;
//     return 0;
//   });
// }

// const sortHiringStage = (applicants: Applicant[], order: string): Applicant[] => {
//   const stageOrder = ['Accepted', 'Applied', 'Hired', 'Inreview', 'Declined'];
//   return [...applicants].sort((a, b) => {
//     if (stageOrder.indexOf(a.hiringStage) < stageOrder.indexOf(b.hiringStage)) return order === 'asc' ? -1 : 1;
//     if (stageOrder.indexOf(a.hiringStage) > stageOrder.indexOf(b.hiringStage)) return order === 'asc' ? 1 : -1;
//     return 0;
//   });
// }

// function TotalApplicants() {
//   const [sortedApplicants, setSortedApplicants] = useState<Applicant[]>(totalApplicantsMock);
//   const [sortConfig, setSortConfig] = useState<{ key: string, order: string }>({ key: '', order: '' });
//   const [searchTerm, setSearchTerm] = useState<string>('');

//   useEffect(() => {
//     handleSearch();
//   }, [searchTerm]);

//   const handleSort = (key: keyof Applicant) => {
//     let order = 'asc';
//     if (sortConfig.key === key && sortConfig.order === 'asc') {
//       order = 'desc';
//     }
//     let sortedData;
//     if (key === 'level') {
//       sortedData = sortLevels(sortedApplicants, order);
//     } else if (key === 'hiringStage') {
//       sortedData = sortHiringStage(sortedApplicants, order);
//     } else {
//       sortedData = sortApplicants(sortedApplicants, key, order);
//     }
//     setSortedApplicants(sortedData);
//     setSortConfig({ key, order });
//   }

//   const handleSearch = () => {
//     const filteredApplicants = totalApplicantsMock.filter(applicant =>
//       applicant.fullName.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setSortedApplicants(filteredApplicants);
//   }

//   return (
//     <Container>
//       <ActivatedUserNavbar/>
//       <Wrapper>
//         <TotalApplicantsWrapper>
//           <TotalApplicantsWrapperTop>
//             <TotalText>Total Applicants : {sortedApplicants.length}</TotalText>
//             <TotalApplicantsTopRight>
//               <div style={{display: "flex"}}>
//                 <SearchApplicantsInput
//                   type='text'
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   style={{position: 'relative'}}
//                 />
//                 <img src={searchIcon} alt="" style={{position: 'absolute', top: "277px", marginLeft: "10px"}}/>
//               </div>
//               <FilterButton onClick={handleSearch}>
//                 <img src={filterIcon} alt="" />
//                 <p>Filter</p>
//               </FilterButton>
//             </TotalApplicantsTopRight>
//           </TotalApplicantsWrapperTop>

//           <TotalApplicantsWrapperBottom>
//             <TotalApplicantsDiv>
//               <Checkbox {...label} />
//               <TotalApplicantsBox
//                 onClick={() => handleSort('fullName')}
//               >
//                 <TotalApplicantsBottomText>Full Name</TotalApplicantsBottomText>
//                 <img src={arrowsIcon} alt="" />
//               </TotalApplicantsBox>
//             </TotalApplicantsDiv>

//             <TotalApplicantsBox
//               className='level'
//               onClick={() => handleSort('level')}

//             >
//               <TotalApplicantsBottomText>Level</TotalApplicantsBottomText>
//               <img src={arrowsIcon} alt="" />
//             </TotalApplicantsBox>

//             <TotalApplicantsBox
//               className='stage'
//               onClick={() => handleSort('hiringStage')}

//             >
//               <TotalApplicantsBottomText>Hiring Stage</TotalApplicantsBottomText>
//               <img src={arrowsIcon} alt="" />
//             </TotalApplicantsBox>

//             <TotalApplicantsBox
//               className='date'
//               onClick={() => handleSort('appliedDate')}

//             >
//               <TotalApplicantsBottomText>Applied Date</TotalApplicantsBottomText>
//               <img src={arrowsIcon} alt="" />
//             </TotalApplicantsBox>

//             <TotalApplicantsBox className='role'>
//               <TotalApplicantsBottomText>Job Role</TotalApplicantsBottomText>
//               <img src={arrowsIcon} alt="" />
//             </TotalApplicantsBox>
//           </TotalApplicantsWrapperBottom>
//         </TotalApplicantsWrapper>

//         <TotalTableContainer>
//           {sortedApplicants.map((data, key) => (
//             <TableRow key={key} style={{ background: key % 2 === 0 ? '#F8F8FD' : '#FFFFFF' }}>
//               <TotalApplicantsDiv>
//                 <Checkbox {...label} />
//                 <Profile/>
//                 <TableText>{data.fullName}</TableText>
//               </TotalApplicantsDiv>

//               <TotalApplicantsBox className='level'>
//                 <TableText>{data.level}</TableText>
//               </TotalApplicantsBox>

//               <TotalApplicantsBox className='stage'>
//                 <StageWrapper style={{background: getStageColor(data.hiringStage)}}>
//                   {data.hiringStage}
//                 </StageWrapper>
//               </TotalApplicantsBox>

//               <TotalApplicantsBox className='date'>
//                 <TableText>{data.appliedDate}</TableText>
//               </TotalApplicantsBox>

//               <TotalApplicantsBox className='role'>
//                 <TableText>{data.jobRole}</TableText>
//               </TotalApplicantsBox>

//               <Link to={`/user/${data.id}`} style={{textDecoration: "none"}}>
//                 <SeeApplicationButton>See Application</SeeApplicationButton>
//               </Link>
//             </TableRow>
//           ))}
//         </TotalTableContainer>
//       </Wrapper>
//     </Container>
//   )
// }

// export default TotalApplicants;

import React, { useState, useEffect } from "react";
import {
  Container,
  FilterButton,
  MobileLevel,
  MobileTableRow,
  MobileTableRowDiv,
  MobileTableRowName,
  Profile,
  SearchApplicantsInput,
  SeeApplicationButton,
  StageWrapper,
  TableRow,
  TableText,
  TotalApplicantsBottomText,
  TotalApplicantsBox,
  TotalApplicantsDiv,
  TotalApplicantsTopRight,
  TotalApplicantsWrapper,
  TotalApplicantsWrapperBottom,
  TotalApplicantsWrapperTop,
  TotalTableContainer,
  TotalText,
  Wrapper,
} from "./style";
import { totalApplicantsMock } from "../mockData/totalApplicants";

import searchIcon from "../../assets/search-icon.svg";
import filterIcon from "../../assets/filter-icon.svg";

import ActivatedUserNavbar from "../home/activatedUserNavbar";

import Checkbox from "@mui/material/Checkbox";

import arrowsIcon from "../../assets/table-icon.svg";
import { Link } from "react-router-dom";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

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

const sortApplicants = (
  applicants: Applicant[],
  key: keyof Applicant,
  order: string
): Applicant[] => {
  return [...applicants].sort((a, b) => {
    if (a[key] < b[key]) return order === "asc" ? -1 : 1;
    if (a[key] > b[key]) return order === "asc" ? 1 : -1;
    return 0;
  });
};

const sortLevels = (applicants: Applicant[], order: string): Applicant[] => {
  const levelOrder = ["A Level / Entry", "B Level / Middle", "C Level / Senior", "Director"];
  return [...applicants].sort((a, b) => {
    if (levelOrder.indexOf(a.level) < levelOrder.indexOf(b.level))
      return order === "asc" ? -1 : 1;
    if (levelOrder.indexOf(a.level) > levelOrder.indexOf(b.level))
      return order === "asc" ? 1 : -1;
    return 0;
  });
};

const sortHiringStage = (
  applicants: Applicant[],
  order: string
): Applicant[] => {
  const stageOrder = ["Accepted", "Applied", "Hired", "Inreview", "Declined"];
  return [...applicants].sort((a, b) => {
    if (stageOrder.indexOf(a.hiringStage) < stageOrder.indexOf(b.hiringStage))
      return order === "asc" ? -1 : 1;
    if (stageOrder.indexOf(a.hiringStage) > stageOrder.indexOf(b.hiringStage))
      return order === "asc" ? 1 : -1;
    return 0;
  });
};

function TotalApplicants() {
  const [sortedApplicants, setSortedApplicants] =
    useState<Applicant[]>(totalApplicantsMock);
  const [sortConfig, setSortConfig] = useState<{ key: string; order: string }>({
    key: "",
    order: "",
  });
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selectedApplicants, setSelectedApplicants] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  const handleSort = (key: keyof Applicant) => {
    let order = "asc";
    if (sortConfig.key === key && sortConfig.order === "asc") {
      order = "desc";
    }
    let sortedData;
    if (key === "level") {
      sortedData = sortLevels(sortedApplicants, order);
    } else if (key === "hiringStage") {
      sortedData = sortHiringStage(sortedApplicants, order);
    } else {
      sortedData = sortApplicants(sortedApplicants, key, order);
    }
    setSortedApplicants(sortedData);
    setSortConfig({ key, order });
  };

  const handleSearch = () => {
    const filteredApplicants = totalApplicantsMock.filter((applicant) =>
      applicant.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSortedApplicants(filteredApplicants);
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    if (newSelectAll) {
      const newSelectedApplicants = new Set<number>();
      sortedApplicants.forEach((applicant) =>
        newSelectedApplicants.add(applicant.id)
      );
      setSelectedApplicants(newSelectedApplicants);
    } else {
      setSelectedApplicants(new Set());
    }
  };

  const handleCheckboxChange = (id: number) => {
    const newSelectedApplicants = new Set(selectedApplicants);
    if (newSelectedApplicants.has(id)) {
      newSelectedApplicants.delete(id);
    } else {
      newSelectedApplicants.add(id);
    }
    setSelectedApplicants(newSelectedApplicants);
  };

  return (
    <Container>
      <ActivatedUserNavbar />
      <Wrapper>
        <TotalApplicantsWrapper>
          <TotalApplicantsWrapperTop>
            <TotalText>Total Applicants : {sortedApplicants.length}</TotalText>
            <TotalApplicantsTopRight>
              <div style={{ display: "flex" }}>
                <SearchApplicantsInput
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ position: "relative" }}
                  placeholder="Search applicants"
                />
                <img
                  src={searchIcon} alt=""
                  style={{
                    position: "absolute",
                    top: "277px",
                    marginLeft: "10px",
                  }}
                  className="img"
                />
              </div>
              <FilterButton onClick={handleSearch}>
                <img src={filterIcon} alt="" />
                <p>Filter</p>
              </FilterButton>
            </TotalApplicantsTopRight>
          </TotalApplicantsWrapperTop>

          <TotalApplicantsWrapperBottom>
            <TotalApplicantsDiv>
              <Checkbox
                {...label}
                checked={selectAll}
                onChange={handleSelectAll}
              />
              <TotalApplicantsBox onClick={() => handleSort("fullName")}>
                <TotalApplicantsBottomText>Full Name</TotalApplicantsBottomText>
                <img src={arrowsIcon} alt="" />
              </TotalApplicantsBox>
            </TotalApplicantsDiv>

            <TotalApplicantsBox
              className="level"
              onClick={() => handleSort("level")}
            >
              <TotalApplicantsBottomText>Level</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox
              className="stage"
              onClick={() => handleSort("hiringStage")}
            >
              <TotalApplicantsBottomText>
                Hiring Stage
              </TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox
              className="date"
              onClick={() => handleSort("appliedDate")}
            >
              <TotalApplicantsBottomText>
                Applied Date
              </TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>

            <TotalApplicantsBox className="role">
              <TotalApplicantsBottomText>Job Role</TotalApplicantsBottomText>
              <img src={arrowsIcon} alt="" />
            </TotalApplicantsBox>
          </TotalApplicantsWrapperBottom>
        </TotalApplicantsWrapper>

        <TotalTableContainer>
          {sortedApplicants.map((data, key) => (
            <TableRow
              key={key}
              style={{ background: key % 2 === 0 ? "#F8F8FD" : "#FFFFFF" }}
            >
              <TotalApplicantsDiv>
                <Checkbox
                  {...label}
                  checked={selectedApplicants.has(data.id)}
                  onChange={() => handleCheckboxChange(data.id)}
                  className="checkbox"
                />
                <Profile />
                <TableText className="name-none">{data.fullName}</TableText>
              </TotalApplicantsDiv>

              <TotalApplicantsBox className="level">
                <TableText>{data.level}</TableText>
              </TotalApplicantsBox>

              <TotalApplicantsBox className="stage">
                <StageWrapper
                  style={{ background: getStageColor(data.hiringStage) }}
                >
                  {data.hiringStage}
                </StageWrapper>
              </TotalApplicantsBox>

              <TotalApplicantsBox className="date">
                <TableText>{data.appliedDate}</TableText>
              </TotalApplicantsBox>

              <TotalApplicantsBox className="role">
                <TableText>{data.jobRole}</TableText>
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

              <Link to={`/user/${data.id}`} style={{ textDecoration: "none" }}>
                <SeeApplicationButton>See Application</SeeApplicationButton>
              </Link>
            </TableRow>
          ))}
        </TotalTableContainer>
      </Wrapper>
    </Container>
  );
}

export default TotalApplicants;
