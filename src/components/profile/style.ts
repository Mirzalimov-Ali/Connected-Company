import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    background: #F8F8FF;
    min-height: 100vh;
`

export const Wrapper = styled.div`
    margin-top: 100px;
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-bottom: 100px;
`   

export const Left = styled.div`
    width: 275px;
    height: 971px;
    border-radius: 14px;
    background: var(--Neutrals-0, #FFF);
    box-shadow: 0px -1px 0px 0px #D6DDEB inset;
    position: relative;
`

export const LeftPurple = styled.div`
    background: var(--pastel-purple, #E3D3FB);
    width: 100%;
    height: 120px;
    border-radius: 10px;
    position: absolute;
    top: 0;
    z-index: 1;
`

export const ProfileImg = styled.div`
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background: #FFF;
    margin: auto;
    margin-top: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 2;
`

export const Avatar = styled.img`
    width: 85%;
    height: 85%;
    border-radius: 50%;
    background: gainsboro;
`

export const NameWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 10px;
    padding: 0 26px;
`

export const Name = styled.h2`
    color: var(--black-main, #161C1C);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 28.8px */
    width: 200px;
`

export const Country = styled.div`
    display: flex;
    width: 68px;
    height: 29px;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border-radius: 14px;
    background: var(--Primary-50, #E8F1FF);
    color: var(--Primary-500, #0A65CC);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px; /* 125% */
`

export const JobWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px;
    background: var(--Neutrals-10i, #F8F8FD);
    height: 121px;
`  

export const JobWrapperTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    p {
        color: var(--Neutrals-100, #25324B);

        /* Body/Small - Regular */
        font-family: 'Epilogue';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 22.4px */
    }
    span {
        color: var(--Neutrals-60, var(--gray, #7C8493));
        text-align: right;

        /* Body/Small - Regular */
        font-family: 'Epilogue';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 22.4px */
    }
`

export const JobWrapperLine = styled.div`
    width: 100%;
    height: 1px;
    background: var(--Neutrals-20, #D6DDEB);
`

export const JobWrapperBottom = styled.div`
    display: flex;
    flex-direction: column;

    p {
        color: var(--Neutrals-80, #515B6F);

        /* Body/Small - Regular */
        font-family: 'Epilogue';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 22.4px */
    }
`

export const B = styled.b`
    color: var(--Neutrals-100, #25324B);

    /* Body/Normal - SemiBold */
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
`

export const JobWrapperDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    div {
        width: 4px;
        height: 4px;
        background: #515B6F;
    }
`

export const ScheduleWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-top: 10px;
`

export const ScheduleButton = styled.div`
    display: flex;
    width: 169px;
    justify-content: center;
    align-items: center;
    height: 50px;
    border-radius: 8px;
    border: 1px solid var(--Brands-Secondary, #CCCCF5);
    color: var(--pastel-blue, #6E86FF);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 25.6px */
    cursor: pointer;

    &:hover {
        background: #6E86FF;
        color: white;
    }
    &.chat-icon:hover {
        background: none;
        border: 1px solid green;
    }
    &.chat-icon {
        width: 56px;
    }
`


export const DetailsWrapper = styled.div`
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`

export const Title = styled.div`
    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
` 

export const GrayText = styled.p`
    color: var(--Neutrals-60, var(--gray, #7C8493));
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
`

export const Value = styled.p`
    color: var(--black-main, #161C1C);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
`

export const DetailsBox = styled.div`
    display: flex;
    align-items: center;
    gap: 13px;
`

export const SocialLinksWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 20px;
`

export const BlueLink = styled.p`
    color: var(--pastel-blue, #6E86FF);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
`

export const OpenButton = styled.div`
    width: 100%;
    border-radius: 8px;
    background: var(--pastel-green, #C4DFDD);
    height: 42px;
    display: flex;
    justify-content: center;
    gap: 3px;
    align-items: center;
    border: none;
    cursor: pointer;

    color: var(--green, #658987);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 22.4px */

    /* margin-top: 25px; */
    /* margin-bottom: 30px; */
`


export const Right = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 16px 53px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    width: 829px;

    padding-bottom: 100px;

    @media only screen and (max-width: 1130px) {
        width: 638px;
    }
`

export const RightTop = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
`

export const RightTopLeft = styled.div`
    display: flex;
    align-items: center;
    gap: 40px;
`

export const RightTopText = styled.p`
    color: var(--Neutrals-60, var(--gray, #7C8493));
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
    cursor: pointer;
`

export const RightTopLine = styled.div`
    width: 100%;
    height: 1px;
    background: var(--Neutrals-20, #D6DDEB);
`

export const PersonalInfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;

    h3 {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 28.8px */
    }
`

export const AboutMeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;

    p {
        color: var(--Neutrals-60, var(--gray, #7C8493));
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
    b {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 25.6px */
        width: 672px;
    }
    
    @media only screen and (max-width: 1130px) {
        b {
            width: 456px;
        }
    }
`

export const DataRowDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 118px;
`

export const DataRow = styled.div`
    display: flex;
    flex-direction: column;
    width: 174px;

    p {
        color: var(--Neutrals-60, var(--gray, #7C8493));
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
    b {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 25.6px */
    }
    span {
        color: #A8ADB7;
    }
`

export const ProJob = styled.div`
    display: flex;
    align-items: center;
    gap: 65px;
    margin-top: 49px;
`

// export const BlueBox = styled.div`
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     border-radius: 8px;
//     background: var(--Neutrals-10i, #F8F8FD);
//     color: var(--Brands-Primary, #4640DE);
//     font-family: 'Pretendard-Regular';
//     font-size: 16px;
//     font-style: normal;
//     font-weight: 400;
//     line-height: 160%; /* 25.6px */
//     padding: 4px 12px;

//     @media only screen and (max-width: 1130px) {
//         width: 100px;
//     }
// `

// export const BlueBoxWrapper = styled.div`
//     display: flex;
//     gap: 4px;
//     min-width: 368px;

//     @media only screen and (max-width: 1130px) {
//         display: grid;
//         grid-template-columns: repeat(2, 1fr);
//     }
// `

export const BlueBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: var(--Neutrals-10i, #F8F8FD);
  color: var(--Brands-Primary, #4640DE);
  font-family: 'Pretendard-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 160%; /* 25.6px */
  padding: 4px 12px;
  /* width: auto; */

  @media only screen and (max-width: 1130px) {
    width: 120px;
  }
`;

export const BlueBoxWrapper = styled.div`
  display: flex;
  gap: 4px;
  min-width: 368px;

  @media only screen and (max-width: 1130px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    min-width: 200px;
  }
`;

export const P = styled.p`
    color: var(--Neutrals-60, var(--gray, #7C8493));
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
`

export const Desc = styled.b`
    color: var(--Neutrals-100, #25324B);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%; /* 25.6px */
`

export const DataBox = styled.div`
    display: flex;
    flex-direction: column;
`

export const DataWrapper = styled.div`
    display: flex;
    gap: 22px;
`

export const EducationWrapper = styled.div`
    display: flex;
    gap: 24px;
    align-items: start;
`

export const EducationWrapperLeft = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;

    b {
        color: var(--black-main, #161C1C);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
        width: 611px;
        margin-top: 5px;
    }

    @media only screen and (max-width: 1130px) {
        b {
            width: 328px;
        }
    }

    span {
        display: flex;
        gap: 6px;
        align-items: center;
        width: 349px;
    }
`

export const StageLineOne = styled.div`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;

    h3 {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 28.8px */
    }
`

export const RatingButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 8px;
    border: 1px solid var(--Brands-Secondary, #CCCCF5);
    background: none;
    cursor: pointer;

    color: var(--pastel-blue, #6E86FF);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 25.6px */

    width: 149px;
    height: 50px;

    &:hover {
        background: gainsboro;
    }
`

export const StageWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-top: 20px;
    width: 90%;
`

export const StageBox = styled.div``


export const Stage = styled.div`
    width: 184.42px;
    height: 50px;
    transform: rotate(100deg);
    overflow: hidden;

    display: flex;
    justify-content: center;
    align-items: center;

    background: #F8F8FD;

    color: var(--pastel-blue, #7C8493);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%;
    
    transform: skew(-21deg);

    &.left-none {
        transform: none;
    }

    &.right-none {
        transform: none;
    }

    @media only screen and (max-width: 1130px) {
        width: 131px;
    }
`

export const StageText = styled.p`
    transform: skew(20deg);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-weight: 600;
    color: var(--pastel-blue, #7C8493);
    line-height: 160%;
    text-align: center;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    &.left-none {
        transform: none;
    }

    &.right-none {
        transform: none;
    }
`

export const StageInfoWrapper = styled.div`
    display: flex;
    gap: 53px;
`

export const StageInfoText = styled.h4`
    color: var(--Neutrals-100, #25324B);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */

    margin: 20px 0 8px 0;
`

export const InterviewStatus = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 10px;
    border-radius: 80px;
    background: var(--green-light, #CDE8BF);

    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 22.4px */
`

export const NextButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 189px;
    height: 50px;
    border-radius: 8px;
    border: 1px solid var(--Brands-Secondary, #CCCCF5);
    background: var(--Neutrals-10i, #F8F8FD);
    cursor: pointer;

    color: rgba(110, 134, 255, 0.50);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 25.6px */

    margin-top: 24px;

    &:hover {
        background: rgb(110, 134, 255);
        color: white;
    }
`