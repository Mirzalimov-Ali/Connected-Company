import styled from "styled-components";

export const PostJobContainer = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background: #F8F8FF;
    /* max-width: 100vw; */
`

export const PostJobWrapper = styled.div`
    /* padding-top: 100px; */
    width: 1120px;
    margin: 0 auto;
    border-radius: 8px;
    border: 1px solid #D6DDEB;
    background: #FFF;
    margin-top: 100px;
    margin-bottom: 50px;
    /* height: 1692px; */

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }

    @media only screen and (max-width: 950px) {
        width: 90%;
    }
`

export const PostJobMiniWrapper = styled.div`
    padding: 16px 32px;
`

export const Title = styled.div`
    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 40px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%;
`

export const StepWrapper = styled.div`
    width: 1048px;
    margin: auto;
    height: 85px;
    margin-top: 40px;

    display: flex;
    padding: 14px 24px;
    justify-content: space-between;
    flex-direction: column;
    /* align-items: center; */
    border-radius: 4px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);

    @media only screen and (max-width: 1130px) {
        width: 100%;
    }

    @media only screen and (max-width: 950px) {
        height: 126px;
    }
`

export const StepWrapperMini = styled.div`
    width: 1014px;
    margin: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 25px;

    @media only screen and (max-width: 1130px) {
        width: 100%;
        justify-content: space-between;
        padding-right: 0;
    }
`

export const StepTextWrapper = styled.div`
    display: none;
    gap: 6px;
    align-items: center;
    
    p {
        color: var(--Brands-Primary, #4640DE);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
    b {
        color: var(--Neutrals-100, #25324B);
        font-feature-settings: 'cv11' on;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-style: normal;
        font-weight: 500;
        line-height: 120%; /* 24px */
    }
    div {
        width: 1px;
        height: 26px;
        background: var(--Neutrals-20, #D6DDEB);
    }

    @media only screen and (max-width: 950px) {
        display: flex;
    }
`

export const InformationDiv = styled.div`
    /* padding: 32px; */
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin-top: 30px;
`

export const InformationBox = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;

    @media only screen and (max-width: 950px) {
        flex-direction: column;
    }
`

export const InformationCircle = styled.div`
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #6E86FF;
`

export const InformationTextWrapper = styled.div`
    display: flex;
    flex-direction: column;
    p {
        color: var(--pastel-blue, #6E86FF);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
    b {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Epilogue';
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 28.8px */
    }

    @media only screen and (max-width: 950px) {
        &.mobile-none-text {
            display: none;
        }
        display: none;
        flex-direction: row;
        align-items: center;
        gap: 12px;
    }
`

export const PriceWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 80px;
    padding: 0 24px;

    @media only screen and (max-width: 950px) {
        width: 100%;
        justify-content: space-between;
        gap: 0;
        padding: 0;
    }
`

export const VerticalLine = styled.div`
    width: 1px;
    height: 40px;
    background: #D6DDEB;

    @media only screen and (max-width: 950px) {
        width: 55px;
        height: 2px;
        &.tiny-line {
            width: 1px;
        }
    }
`

export const InformationTitle = styled.b`
    color: var(--Neutrals-100, #25324B);
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; 
` 

export const InformationDesc = styled.p`
    color: var(--Neutrals-60, #7C8493);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; 
`

export const Line = styled.div`
    width: 1056px;
    height: 1px;
    background: #D6DDEB;

    @media only screen and (max-width: 1130px) {
        width: 100%;
    }
`

export const InformationWrapper = styled.div`
    display: flex;

    @media only screen and (max-width: 950px) {
        flex-direction: column;
        gap: 10px;
        .select {
            width: 100% !important;
        }
    }
`

export const WorkingConditionsWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
`

export const WorkingConditionWrapperBottom = styled.div`
    display: flex;
    width: 90%;
    justify-content: space-between;
    align-items: end;

    @media only screen and (max-width: 1130px) {
        width: 100%;
    }

    @media only screen and (max-width: 950px) {
        flex-direction: column;
        align-items: start;
        gap: 10px;
    }
`

export const InformationWrapperLeft = styled.div`
    width: 450px;

    @media only screen and (max-width: 1130px) {
        width: 320px;
    }
`

export const JobTitleWrapperBox = styled.div`
    display: flex;
    flex-direction: column;
`

export const JobLocationSearchInput = styled.input`
    display: flex;
    width: 314px;
    padding: 12px 16px;
    padding-right: 40px;
    align-items: center;
    color: var(--Neutrals-40, black);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
    border-radius: 8px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    height: 50px;

    /* position: relative; */

    &:focus {
        outline-style: groove;
    }

    &::placeholder {
        color: var(--Neutrals-40, #A8ADB7);
    }

    @media only screen and (max-width: 950px) {
        width: 100%;
    }
`

export const JobTitleWrapperInput = styled.input`
    padding: 12px 10px;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
    border-radius: 8px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    width: 430px;
    background: var(--Neutrals-0, #FFF);
    &:focus {
        outline-style: groove;
    }
    &::placeholder {
        color: var(--Neutrals-40, #A8ADB7);
    }

    @media only screen and (max-width: 950px) {
        width: 100%;
    }
`

export const EmploymentRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    
    @media only screen and (max-width: 950px) {
        .grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            justify-content: start !important; 
        }
    }
    
`

export const SalaryRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 22px;
`

export const PriceBox = styled.div`
    min-width: 143px;
    max-width: 143px;
    height: 50px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    padding: 12px 16px 12px 8px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    img {
        margin-top: 5px;
    }
    p {
        color: var(--Neutrals-100, #25324B);
        text-align: center;
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 25.6px */
    }
`

export const JobCategoriesText = styled.div`
    color: var(--Neutrals-80, #515B6F);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
    margin-bottom: 10px;

    @media only screen and (max-width: 950px) {
        &.mobile-none-text {
            display: none;
        }
    }
`

export const SkillWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`

export const AddSkillButton = styled.button`
    display: flex;
    padding: 10px 16px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 8px;
    border: 1px solid var(--Brands-Secondary, #CCCCF5);
    cursor: pointer;
    background: none;
    width: 133px;
    height: 46px;

    color: var(--pastel-blue, #6E86FF);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 25.6px */
    &:hover {
        background: #CCCCF5;
    }
`

export const Skills = styled.div`
    display: flex;
    gap: 32px;
    align-items: center;

    @media only screen and (max-width: 950px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
    }
`

export const Skill = styled.div`
    display: flex;
    padding: 4px 4px 4px 12px;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: 0.5s;
    border-radius: 8px;
    background: var(--Neutrals-10i, #F8F8FD);


    &:hover {
        transform: scale(1.1);
        transition: 0.6s;
    }

    p {
        color: var(--pastel-blue, #6E86FF);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
    }
`

export const NextStep = styled.button`
    display: flex;
    width: 137px;
    height: 57px;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: var(--pastel-blue, #6E86FF);
    cursor: pointer;
    border: none;

    color: var(--Neutrals-0, #FFF);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 28.8px */
    text-decoration: none;

    &:hover {
        background: #667dee;
    }

    &:active {
        background: #455ac6;
    }

    @media only screen and (max-width: 950px) {
        margin-top: 24px;
    }
`

export const AddBenefitButton = styled.button`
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
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 22.4px */
    width: 136px;
    height: 42px;

    &:hover {
        background: rgb(196, 223, 221);
        border: none;
    }
`

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-top: 16px;

    @media only screen and (max-width: 950px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media only screen and (max-width: 690px) {
        grid-template-columns: repeat(1, 1fr);
    }
`

export const GridBox = styled.div`
    display: flex;
    width: 274px;
    padding: 16px;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 24px;
    border-radius: 4px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
`

export const GridBoxTop = styled.div`
    display: flex;
    align-items: start;
    width: 100%;
    justify-content: space-between;
`

export const CloseIcon = styled.img`
    cursor: pointer;
    transition: 0.3s;
    &:hover {
        transform: scale(1.05);
        transition: 0.5s;
    }
`

export const GridBoxBottom = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    b {
        color: var(--black-main, #161C1C);
        font-feature-settings: 'cv11' on;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        line-height: 120%; /* 24px */
    }
    p {
        color: var(--Neutrals-80, #515B6F);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 25.6px */
        width: 242px;
    }
`


export const SelectLabel = styled.label`
    color: #515B6F;
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 20px; /* 142.857% */
`

export const SelectWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3px;
`

export const RadioWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    cursor: pointer;

    label {
        color: var(--black-main, #161C1C);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 25.6px */
        cursor: pointer;
    }
`

export const ConditionsWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;

    @media only screen and (max-width: 1130px) {
        grid-template-columns: repeat(2, 1fr);
    }
`

export const ConditionBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;

    label {
        color: var(--Neutrals-80, #515B6F);
        font-family: 'Pretendard-Regular';
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: 160%; /* 25.6px */
    }
`

export const WorkingImgWrapper = styled.div`
    @media only screen and (max-width: 1130px) {
        display: none;
    }
`

export const WorkingImg = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 0fr);
    gap: 12px;
`