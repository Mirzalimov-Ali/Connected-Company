import { stepLabelClasses } from "@mui/material";
import styled from "styled-components";

export const NavbarBigContainer = styled.div`
    height: 139px;
`

export const NavbarContainer = styled.div`
    position: fixed;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 3px 0px rgba(0, 0, 0, 0.25);
    background-color: #fff;
    z-index: 99999;
    height: 139px;

    @media only screen and (max-width: 1130px) {
        padding: 0 54px;
    }

    @media only screen and (max-width: 800px) {
        padding: 0 17px;
        /* max-width: 100vw; */
    }
`

export const ProfileWrapper = styled.div`
    padding: 24px;
    display: flex;
    flex-direction: column;
    /* gap: 28.5px; */
    background: #fff;
`

export const ProfileWrapperMini = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px; /* 77.778% */
    letter-spacing: -0.25px;
    padding: 12px 20px;

    &:hover {
        background: gainsboro;
        border-radius: 10px;
    }
`

export const NavbarCenterContainer = styled.div`
    display: flex;
    justify-content: space-between;
    width: 1110px;
    padding: 21px 0px 16px 0px;

    @media only screen and (max-width: 1130px) {
        width: 100%;
    }
`

export const SectionContainer = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 40px;
    Link {
        color: #000;
    }
    img {
        transition: 0.3s;
    }
    img:hover {
        transform: scale(1.08);
        transition: 0.7s;
    }
    
`

export const ChatImg = styled.img`
    @media only screen and (max-width: 450px) {
        display: none;
    }
`

export const NavbarLink = styled.div`
    color: #000;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
`

export const Language = styled.div`
    display: flex;
    color: #6E86FF;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;

    @media only screen and (max-width: 800px) {
        display: none;
    }
`

export const NavbarLine = styled.div`
    width: 1110px;
    height: 1px;
    background-color: #BFBFBFE5;
`

// Home
export const HomeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`


export const WelcomeBox = styled.div`
    width: 1120px;
    height: 300px;
    border-radius: 8px;
    border: 1px solid var(--shadow-gray, rgba(20, 20, 20, 0.05));
    background: #E3D3FB;
    box-shadow: 0px 10px 15px rgba(0, 0, 0, 0.18);

    margin-top: 100px;
    padding: 35px;

    display: flex;
    justify-content: space-between;
    align-items: center;

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }

    @media only screen and (max-width: 932px) {
        width: 100%;
        height: 250px;
        padding: 15px;
    }

    @media only screen and (max-width: 450px) {
        width: 97%;
    }

    @media only screen and (max-width: 400px) {
        min-width: 100vw;
    }
`

export const WelcomeBoxLeft = styled.div`
    display: flex;
    flex-direction: column;
    gap: 37px;
    margin-top: 80px;
`

export const WelcomeBoxButton = styled.button`
    display: flex;
    width: 269px;
    height: 52px;
    justify-content: center;
    align-items: center;
    gap: 20px;
    border-radius: 8px;
    background: var(--button-white, linear-gradient(90deg, #FDFBFB 0%, #EBEDEE 100%));
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.10);
    color: #6E86FF;
    font-size: 18px;
    border: none;
    cursor: pointer;
    transition: 0.2s ease;
    /* &:hover{
        transform: translateY(0);
        background: linear-gradient(to left, rgb(110, 205, 179) 5%, #8f56e5 90%);  
        box-shadow: 5px 0px 10px 0px #00000021;
        transition: 1s;
        gap: 10px;
        color: black;
    } */

    &:hover {
        background: #6E86FF;
        color: #fff;
        svg > path {
            stroke: #fff;
        }
    }

    @media only screen and (max-width: 450px) {
        width: 100%;
    }

    @media only screen and (max-width: 400px) {
        width: 90vw;
    }
`

export const WelcomeLeftText = styled.div`
    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 32px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;

    span {
        font-weight: 600;
    }
    
    @media only screen and (max-width: 780px) {
        font-size: 24px;
        width: 246px;
    }
`

export const WelcomeRight = styled.img`
    animation: ManImg 2s ease-in-out infinite;

    @keyframes ManImg {
        0% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0); }
    }
    
    @media only screen and (max-width: 700px) {
        width: 147px;
    }

    @media only screen and (max-width: 450px) {
        width: 30%;
    }

    @media only screen and (max-width: 400px) {
        display: none;
    }
`

// view all postings

interface CardProps {
    borderColor: string;
}

export const PostingsWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: start;
    /* width: 1110px; */
    padding-top: 100px;
    /* margin: auto; */
    gap: 25px;
    h2 {
        color: #000;
        font-family: "Pretendard-Regular";
        font-size: 24px;
        font-style: normal;
        font-weight: 500; 
        line-height: normal;
        text-align: start;
    }

    @media only screen and (max-width: 936px) {
        align-items: center;
    } 
`

export const PostingsDiv = styled.div`
    display: flex;
    align-items: center;
    &:hover {
        h2 {
            margin-right: 30px;
            transition: 0.7s;
            color: #9322C8;
        }
        
    }

    @media only screen and (max-width: 936px) {
        /* margin-left: 100px; */
        /* width: ; */
    }
`

export const ViewAllPostingsText = styled.h2`
    transition: 0.5s;
    &:hover {
        margin-right: 30px;
        transition: 0.7s;
        /* color: #9322C8; */
        color: #161c1c;
    }

    position: relative;
    color: #161c1c;
    font-family: 'Pretendard-Regular';
    font-size: 35px !important;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    z-index: 99;
    cursor: pointer;
    transition: 0.3s;

    &::before {
        content: '';  
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        /* height: 100%; */
        height: 9px;
        background: #e3d3fb;
        box-shadow: 0px 4px 5px 0px #dbd8d8, 0px -5px 9px 5px #dfcbfd;
        z-index: -99;
        transition: width 0.5s ease;
    }


    &.new::before{
        background: #c4dfdd;
        box-shadow: 0px 4px 5px 0px #dbd8d8, -0px -5px 9px 5px #c4dfdd;
    }

    &.parttime::before{
        background: #b5c2f3a3;
        box-shadow: 0px 4px 5px 0px #dbd8d8, -0px -5px 9px 5px #c2c4fdf2;
    }
    
    &.together::before{
        background: #b5c2f3a3;
        box-shadow: 0px 4px 5px 0px #e3d3fb, -0px -5px 9px 5px #c2c4fdf2;
        height: 1px;
    }
    
    &:hover::before {
        width: 100%;
    }    
    
    &:hover{
        transform: scale(1.06);
        transition: 0.3s;
    }

    &.long-text {
        min-width: 240px;
    }
`

export const Postings = styled.div`
    display: flex;
    gap: 20px;

    @media only screen and (max-width: 1130px) {
        /* min-height: 300px; */
        margin-top: 20px;
        width: 100vw;
        justify-content: center;
        padding: 0 10px;
    }
    @media only screen and (max-width: 936px) {
        flex-direction: column;
        align-items: center;
    }
`

export const Proces = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;

    @media only screen and (max-width: 1130px) {
        display: none;
    }
`

export const PostBox = styled.div<CardProps>`
    position: relative;
    width: 360px;
    height: 328px;
    border-radius: 14px;
    border: 1px solid rgba(20, 20, 20, 0.05);
    background: #fff;
    padding: 39px 21px 22px 21px;
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.20);
    cursor: default;
    transition: all 0.2s;
    border: 2.5px solid transparent;

    

    &:hover {
        transform: scale(1.05);
        animation: borderAnimation 0.5s linear forwards;
    }

    @media only screen and (max-width: 1130px) {
        width: 393px;
        height: 273px;
        padding: 15px;
    }

    @media only screen and (max-width: 450px) {
        width: 100%;
    }

    @keyframes borderAnimation {
        0% {
            border-top-color: transparent;
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        25% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        50% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        75% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: ${(props) => props.borderColor};
            border-left-color: transparent;
        }
        100% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: ${(props) => props.borderColor};
            border-left-color: ${(props) => props.borderColor};
            box-shadow: 0px 6px 10px 10px ${(props) => props.borderColor};
        }
    }
`

export const PostLineOne = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
`

export const Procent = styled.p`
    color: #9322C8;
    font-family: 'Pretendard-Regular';
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%; /* 10px */
    letter-spacing: 0.2px;
`

export const PostName = styled.p`
    color: #161C1C;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px; /* 150% */
    letter-spacing: 0.32px;
`

export const Company = styled.p`
    color: var(--gray-light, #7D7D7D);
    font-family: 'Pretendard-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 300;
    line-height: 20px; /* 166.667% */
    letter-spacing: 0.24px;
`

export const UserNumber = styled.p`
    display: flex;
    min-width: 40px;
    min-height: 40px;
    justify-content: center;
    align-items: center;
    border-radius: 100%;
    background: #E3D3FB;
`

export const PostDescription = styled.p`
    color: var(--gray-basic, #6C6C6C);
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 300;
    line-height: 22px; /* 157.143% */
    letter-spacing: 0.28px;
    margin: 24px 0;
`

export const PostLineThree = styled.div`
    display: flex;
    align-items: center;
    gap: 18px;

    @media only screen and (max-width: 1130px) {
        justify-content: space-between;
        width: 100%;
    }
`

export const PostLineDiv = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
    p {
        color: #7D7D7D;
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 300;
        line-height: 20px; /* 111.111% */
        letter-spacing: 0.36px;
    }

    @media only screen and (max-width: 1130px) {
        p {
            font-size: 16px;
        }
    }       

    @media only screen and (max-width: 950px) {
        p {
            font-size: 14px;
        }
    }
`

export const AllAplicationsButton = styled.button`
    display: flex;
    width: 318px;
    height: 48px;
    align-items: center;
    justify-content: center;
    color: #161C1C;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 100%; /* 18px */
    text-transform: capitalize;
    border-radius: 8px;
    background: #E3D3FB;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.10);
    border: none;
    cursor: pointer;
    margin-top: 42px;

    position: relative;

    
    &:hover{
        transform: translateY(0);
        background: linear-gradient(to left, #ceb6f369 5%, #8f56e5 90%);  
        box-shadow: 5px 0px 10px 0px #00000021;
        transition: 1s;
        gap: 60px;
    }

    @media only screen and (max-width: 1130px) {
        /* width: 260px; */
        width: 100%;
        margin-top: 5px;
    }

`

// Recruitment status
export const StatusContainer = styled.div`
    display: flex;
    width: 1120px;
    padding: 37px 35px;
    justify-content: space-between;
    border-radius: 14px;
    background: #CFE4FF;
    margin-top: 100px;
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.20);

    @media only screen and (max-width: 1130px) {
        width: 96vw;
    }

    @media only screen and (max-width: 800px) {
        flex-direction: column;
        gap: 15px;
        width: 96vw;
    }
`

export const StatusContainerLeft = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`

export const StatusH1 = styled.h1`
    color: #161C1C;
    font-family: 'Pretendard-Regular';
    font-size: 32px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
`

export const StatusP = styled.p`
    color: #000;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    width: 224px;
`

export const StatusContainerRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 25px;
`

export const StatusContainerRightLineOne = styled.div`
    display: flex;
    /* display: grid; */
    /* grid-template-columns: repeat(3, 1fr); */
    gap: 25px;

    @media only screen and (max-width: 575px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }
`

export const StatusBox = styled.div<CardProps>`
    display: flex;
    height: 52px;
    padding: 10px 15px;
    align-items: center;
    /* justify-content: center; */
    border-radius: 8px;
    background: #FFF;
    color: #000;
    text-align: right;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 28.8px */
    width: 174px;

    border: 2.5px solid transparent;
    transition: 0.5s;

    &:hover {
        /* transform: scale(1.05); */
        animation: borderAnimation 0.5s linear forwards;
        transition: 0.5s;
        cursor: pointer;
    }

    &.status-box-long {
        width: 212px;
    }

    @keyframes borderAnimation {
        0% {
            border-top-color: transparent;
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        25% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        50% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        75% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: ${(props) => props.borderColor};
            border-left-color: transparent;
        }
        100% {
            border-top-color: ${(props) => props.borderColor};
            border-right-color: ${(props) => props.borderColor};
            border-bottom-color: ${(props) => props.borderColor};
            border-left-color: ${(props) => props.borderColor};
            box-shadow: 0px 6px 10px 1px ${(props) => props.borderColor};
        }
    }

    @media only screen and (max-width: 1130px) {
        width: 130px;
        gap: 18px !important;
        &.status-box-long2 {
            width: 174px;
        }
        font-size: 16px;
    }
`

export const StatusImgWrapper = styled.div`
    width: 30px;
    height: 30px;
    border-radius: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
`

// Ad
export const AdContainer = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 100px;

    h1 {
        color: #000;
        font-family: 'Pretendard-Regular';
        font-size: 40px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        width: 819px;
    }

    @media only screen and (max-width: 1170px) {
        h1 {
            width: 623px;
            margin-left: -200px;
            text-align: start;
        }
        gap: 60px;
        align-items: center;
    }

    @media only screen and (max-width: 800px) {
        h1 {
            font-size: 24px;
            text-align: center;
            margin-left: 0;
            width: 396px;
        }
    }
`

export const AdWrapper = styled.div`
    display: flex;
    gap: 22px;

    @media only screen and (max-width: 1130px) {
        width: 100vw;
        justify-content: center;
    }
    
    @media only screen and (max-width: 860px) {
        flex-direction: column;
        align-items: center;
    }
`

export const AdBox = styled.div`
    display: flex;
    /* width: 268px;
    height: 249px; */
    padding: 26px 22px;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    border-radius: 14px;
    background: #FFF;
    box-shadow: 0px 4px 4px 0px #CFE4FF;

    b {
        color: #000;
        text-align: center;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
    }

    p {
        color: var(--gray-basic, #6C6C6C);
        font-family: 'Pretendard';
        font-size: 18px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        width: 234px;
    }

    @media only screen and (max-width: 1130px) {
        width: 268px;
    }
`

export const AdImg = styled.img`
    animation: Womens 2s ease-in-out infinite;

    @keyframes Womens {
        0% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0); }
    }

    @media only screen and (max-width: 1170px) {
        display: none;
    }
`

export const JobStatistics = styled.div`
    display: flex;
    /* width: 1110px;
    margin: auto; */
    gap: 32px;
    position: relative;
    margin-top: 100px;
    
    @media only screen and (max-width: 1130px) {
        flex-direction: column;
    }

    @media only screen and (max-width: 450px) {
        max-width: 97vw;
    }

    @media only screen and (max-width: 400px) {
        display: none;
    }
`

export const JobStatisticsLeft = styled.div`
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    padding: 24px;
    width: 736px;
    height: 508px;
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.20);

    h2 {
        color: var(--Neutrals-100, #25324B);
        font-feature-settings: 'cv11' on;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        line-height: 120%; /* 24px */
    }

    @media only screen and (max-width: 800px) {
        width: 394px;
        margin: auto;
    }
`

export const JobStatisticsHeader = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
`

export const JobStatisticsHeaderLeft = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    p {
        color: var(--Neutrals-60, #7C8493);
        font-family: 'Pretendard-Regular';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 22.4px */
    }
`

export const JobStatisticsRight = styled.div`
    display: flex;
    padding: 4px;
    border-radius: 8px;
    background: #AFBCFF;
    width: 204px;
    height: 48px;

    @media only screen and (max-width: 450px) {
        display: none !important;
    }
`

interface JobStatisticProps {
    isActive: boolean;
}

export const JobStatistic = styled.button<JobStatisticProps>`
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background: ${({ isActive }) => (isActive ? 'white' : 'none')};
    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
    border: none;
    cursor: pointer;
    width: 66px;
`

export const Tablist = styled.div`
    display: flex;
    margin-top: 16px;
    gap: 40px;
`

export const Line = styled.div`
    width: 700px;
    border: 1px solid #D6DDEB;
    margin-top: 7px;
    position: absolute;
    top: 120px;

    @media only screen and (max-width: 800px) {
        width: 364px;
        margin-top: 25px;
    }
`

export const TabsText = styled.p<{isActive: boolean}>`
    color: ${({isActive}) => (isActive ? "var(--Neutrals-100, #25324B)" : "var(--Neutrals-60, #7C8493)")};
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
    cursor: pointer;

    padding-bottom: 7px;
    border-bottom: ${({isActive}) => (isActive ? "4px solid #4640DE" : "none")};
`

export const ChartWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 45px;
    
    @media only screen and (max-width: 800px) {
        flex-direction: column;
    }
`

export const Chart = styled.div`
    display: flex;
    flex-direction: column;
`

export const ChartDate = styled.div`
    display: flex;
    width: 313px;
    justify-content: space-between;
    margin-top: -50px;
    p {
        color: var(--Neutrals-60, #7C8493);

        font-family: 'Epilogue';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
`

export const ChartColorData = styled.div`
    display: flex;
    gap: 29px;
    margin: auto;
    div {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    span {
        width: 16px;
        height: 16px;
        border-radius: 3px;
    }
    p {
        color: var(--Neutrals-60, #7C8493);
        text-align: center;
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 25.6px */
    }
`


export const ChartData = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;

    @media only screen and (max-width: 800px) {
        display: flex;
        width: 100vw;
        margin-top: 100px;
    }
`

export const ChartDataBox = styled.div`
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 14px;
    border-radius: 14px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    width: 228px;
    height: 145px;

    @media only screen and (max-width: 800px) {
        width: 394px;
        margin: auto;
    }

    @media only screen and (max-width: 450px) {
        width: 90vw !important;
    }
`

export const ChartDataLineOne = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;

    b {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 28.8px */
    }
    div {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 100%;
        background: var(--pastel-green, #C4DFDD);
        width: 32px;
        height: 32px;
    }
`

export const ChartDataLineTwo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    h1 {
        color: var(--Neutrals-100, #25324B);
        font-feature-settings: 'cv11' on;
        font-family: 'Pretendard-Regular';
        font-size: 36px;
        font-style: normal;
        font-weight: 600;
        line-height: 100%; /* 36px */
    }
    p {
        color: var(--Neutrals-60, #7C8493);
        text-align: center;
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 28.8px */
    }
    span {
        color: var(--pastel-blue, #6E86FF);
        text-align: center;
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 28.8px */
    }

`

export const ChartDataDiv = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
`

export const ChartDataMiniDiv = styled.div`
    display: flex;
    align-items: center;
`

export const JobStatisticRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;

    @media only screen and (max-width: 1130px) {
        /* margin-top: 370px; */
        flex-direction: row;
        gap: 30px;
    }

    @media only screen and (max-width: 800px) {
        margin-top: 370px;
        flex-direction: column;
    }
`

export const JobTitle = styled.h5`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    margin-bottom: 24px;
`

export const JobOpen = styled.div`
    width: 352px;
    height: 175px;
    padding: 24px;
    border-radius: 14px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.20);

    @media only screen and (max-width: 800px) {
        width: 396px;
    }

    @media only screen and (max-width: 450px) {
        width: 95%;
        margin: auto;
    }
`

export const JobDiv = styled.div`
    display: flex;
    gap: 6px;
    align-items: end;
`

export const JobDesc = styled.p`
    color: var(--Neutrals-60, #7C8493);
    font-family: 'Pretendard-Regular';
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 32px */
`

export const JobH1 = styled.h1`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 72px;
    font-style: normal;
    font-weight: 600;
    line-height: 100%; /* 72px */
`

export const Summary = styled.div`
    width: 352px;
    height: 309px;
    padding: 24px;
    border-radius: 14px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.20);

    @media only screen and (max-width: 800px) {
        width: 396px;
    }
    @media only screen and (max-width: 450px) {
        width: 95%;
        margin: auto;
    }
`

export const JobLine = styled.div`
    width: 285px;
    height: 16px;
    background: gray;
    display: flex;
    margin: 8px 0 24px 0;
`

export const ColorLine = styled.div`
    display: flex;
    align-items: center;
    /* width: 270px; */
    /* justify-content: space-between; */
    div {
        display: flex;
        align-items: center;
        gap: 8px;
        p {
            color: var(--Neutrals-60, #7C8493);
            font-family: 'Pretendard-Regular';
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            line-height: 160%; /* 25.6px */
        }
        span {
            color: var(--Neutrals-100, #25324B);
            font-family: 'Pretendard-Regular';
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
            line-height: 160%;
        }
    }
`

export const ColorMiniDiv = styled.div`
    width: 20px;
    height: 20px;
    border-radius: 4px;
`


export const JobMidLine = styled.div`
    height: 100%;
`

export const ColorDiv = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    
`

// ============= saved Container ==============
export const SavedContainer = styled.div`
    display: flex;
    .mobile-flex-img {
        display: none;
    }
    @media only screen and (max-width: 1130px) {
        .mobile-flex-img {
            display: flex;
            margin-top: 100px;
        }
        align-items: start;
        justify-content: space-between;
        width: 90%;
    }

    @media only screen and (max-width: 850px) {
        .mobile-flex-img {
            display: none;
        }
        justify-content: center;
    }
`

export const SavedWrapper = styled.div`
    display: flex;
    gap: 104px;
    align-items: center;
    margin-top: 100px;
    margin-bottom: 189px;
    font-family: 'Pretendard-Regular';

    @media only screen and (max-width: 1130px) {
        flex-direction: column;
        align-items: start;
        justify-content: start;

        height: 500px;
        overflow-y: scroll;
    }

    @media only screen and (max-width: 850px) {
        height: auto;
        overflow-y: none;
    }
`
  
export const SavedItem = styled.div<CardProps>`
    padding: 18px 0px 30px 16px;
    background: white;
    box-shadow: 0px 16px 16px -8px rgba(12, 12, 13, 0.1);
    border-radius: 14px;
    width: 508px;
    cursor: pointer;
    transition: all 0.2s;
    border: 2.5px solid transparent; 

    &:hover {
        transform: scale(1.03);
        animation: boxShadowAnimation 0.5s forwards;
    }

    @keyframes boxShadowAnimation {
        0% {
            box-shadow: -16px 0 16px -8px rgb(99 99 255 / 0%), 0px 4px 4px -4px rgba(12, 12, 13, 0.05);
        }
        100% {
            box-shadow: 0px 16px 16px -8px rgb(99 99 255 / 28%), 0px 4px 4px -4px rgba(12, 12, 13, 0.05);
        }
    }

    @media only screen and (max-width: 800px) {
        width: 90vw;
        &:hover {
            transform: none;
        }
    }
`

export const SavedWorkTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 5px;
    width: 230px;
    p{
        color: #000;
        font-family: 'Pretendard-Regular';
        font-size: 24px;
        font-weight: 500;
        font-style: normal;
        transition: 0.2s;
    }
    &:hover {
        cursor: pointer;
        p {
            margin-right: 20px;
            transition: 0.5s;
            color: #be9cf3;
            cursor: pointer;
        }
        width: 230px;
    }
`

export const SavedItemTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
`
export const Applied = styled.div`
    padding: 4px 11px 4px 6px;
    display: flex;
    gap: 4px;
    font-size: 10px;
    font-weight: 600;
    color: #fff;
    background: #6E86FF;
    border-radius: 4px 0px 0px 4px;
    &.green{
        background: #CDE8BF;
        color: #161C1C;
    }
    &.pink{
        background: #FECFCF;
        color: #161C1C;
    }
`

export const SavedItemBottom = styled.div`
    margin-top: 22px;
    display: flex;
    gap: 8px;
    font-size: 12px;
    color: #181A1F;

    div{
        padding: 4px 8px;
        border-radius: 25px;

        &.pink{
            background: #E3D3FB;
        }
        &.purple{
            background: #CFE4FF;
        }
        &.green{
            background: #CDE8BF;
        }
    }
`


// ====================== job-posting =======================
export const JobsContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    background: #F8F8FF;
`

export const JobPostingContainer = styled.div`
    margin-top: 100px;
    margin-bottom: 100px;

    h1{
        color: #161C1C;
        font-family: 'Pretendard-Regular';
        font-size: 40px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
    }
`

export const JobPostingWrapper = styled.div`
    width: 1120px;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    border: 1px solid #D6DDEB;
    background: #FFF;
    padding: 10px 32px;

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }

    @media only screen and (max-width: 960px) {
        display: none;
    }
`

export const MobileJobPostingWrapper = styled.div`
    display: none;
    flex-direction: column;
    gap: 40px;

    p {
        color: #161C1C;
        font-family: 'Pretendard-Regular';
        font-size: 24px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
    }

    @media only screen and (max-width: 980px) {
        display: flex;
    }
`

export const JobContainerTop = styled.div`
    display: flex;
    gap: 94px;
    margin-top: 60px;
    border-radius: 4px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    margin-bottom: 10px;

    :hover {
        b {
            color: var(--pastel-blue, #6E86FF);
        }
        p {
            color: var(--Neutrals-100, #25324B);
            font-size: 18px;
            font-weight: 600;
        }
    }
`
export const JobPostingTopItem = styled.div`
    padding: 11px 20px;
    display: flex;
    gap: 20px;
    /* box-shadow: 0px 12px 48px 0px rgba(0, 44, 109, 0.1); */
    background: var(--Gray-White, #FFF);
    
    width: 300px;
    font-family: 'Pretendard-Regular';

    b{
        color: var(--gray-light, #7D7D7D);
        font-family: 'Pretendard-Regular';
        font-size: 24px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%;
    }
    p{
        color: var(--gray-light, #7D7D7D);
        font-size: 18px;
    }
    &:hover {
        /* box-shadow: 0px 12px 48px 0px rgba(0, 44, 109, 0.1); */
        box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
        cursor: pointer;
        border-radius: 10px;
        transition: 0.5s;
    }
`

export const JobPostsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 35px;
    margin-top: 100px;
`

export const JobPostingItem = styled.div<CardProps>`
    padding: 35px 32px;
    box-shadow: 0px 16px 16px 0px rgba(12, 12, 13, 0.1);
    gap: 10px;
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    transition: all 0.2s;
    border: 3px solid transparent; 
    background: #FFF;

    &:hover {
        transform: scale(1.02);
        animation: borderAnimation 0.5s linear forwards;
    }

    @keyframes borderAnimation {
        0% {
            border-top-color: transparent;
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        25% {
            border-top-color: ${props => props.borderColor};
            border-right-color: transparent;
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        50% {
            border-top-color: ${props => props.borderColor};
            border-right-color: ${props => props.borderColor};
            border-bottom-color: transparent;
            border-left-color: transparent;
        }
        75% {
            border-top-color: ${props => props.borderColor};
            border-right-color: ${props => props.borderColor};
            border-bottom-color: ${props => props.borderColor};
            border-left-color: transparent;
        }
        100% {
            border-top-color: ${props => props.borderColor};
            border-right-color: ${props => props.borderColor};
            border-bottom-color: ${props => props.borderColor};
            border-left-color: ${props => props.borderColor};
            box-shadow: 0px 6px 10px 1px ${(props) => props.borderColor};
        }
    }

    @media only screen and (max-width: 960px) {
        width: 90vw;
    }
`

export const JobPostingItemTop = styled.div`
    display: flex;
    justify-content: space-between;
    font-family: 'Pretendard-Regular';
    b{
        color: var(--Gray-Scale-900, #191F33);
        font-size: 20px;
        font-weight: 500;
    }
    h5{
        color: var(--Gray-Scale-600, #636A80);
        font-family: Inter;
        font-size: 14px;
        font-weight: 400;
    }
    @media only screen and (max-width: 860px) {
        h5 {
            font-size: 18px;
        }
        flex-direction: column;
    }
`

export const JobPostingItemLineOne = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;

    @media only screen and (max-width: 860px) {
        justify-content: space-between;
    }
`

export const JobTypeContainer = styled.div`
    padding: 4px 12px;
    background: #E8F1FF;
    border-radius: 25px;
    color: #0A65CC;
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-weight: 400;

    &.redButton {
        background: #FECFCF;
        color: #161C1C;
    }
`

export const JobPostingItemTopRight = styled.div`
    display: flex;
    gap: 70px;

    div{
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 36px;

        color: #000;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-weight: 500;
        text-transform: capitalize;
    }

    @media only screen and (max-width: 860px) {
        gap: 0;
        justify-content: space-between;
        div {
            gap: 0;
            margin-top: 30px;
            justify-content: space-between;
        }
        p {
            font-size: 18px;
        }
    }
`

export const JobPostingItembottom = styled.div`
    display: flex;
    gap: 15px;
    justify-content: end;
`

export const PurpleButton = styled.button`
    font-family: 'Pretendard-Regular';
    padding: 12px 24px;
    border-radius: 14px;
    background: #6E86FF;
    border: none;
    font-size: 16px;
    color: #F8F8FF;
    cursor: pointer;
    transition: 0.2s;

    &:hover{
        transform: translateY(0);
        box-shadow: 5px 0px 10px 0px #00000021;
        transition: 0.3s;
        color: black;
    }

    &.red-button {
        background: red;
    }

    @media only screen and (max-width: 460px) {
        width: 20%;
    }
`

export const ActivatedNavbar = styled.div`
    display: flex;
    gap: 16px;
    align-items: center;
    .hello {
        
    }
`

export const ActivatedNavbarRight = styled.div`
    display: flex;
    flex-direction: column;
    div {
        display: flex;
        gap: 8px;
        align-items: center;
        cursor: pointer;
        p {
            color: var(--Neutrals-100, #25324B);
            font-family: 'Epilogue';
            font-size: 20px;
            font-style: normal;
            font-weight: 600;
            line-height: 120%; /* 24px */
        }
    }
`

export const CompanyName = styled.div`
    color: var(--Neutrals-80, #515B6F);
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; 
`


export const EnglishDownArrow = styled.img``


export const PeopleDiv = styled.div`
    display: flex;
    align-items: center;
    img {
        width: 45px;
    }

`