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
    align-items: center;
    border-radius: 4px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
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
`

export const VerticalLine = styled.div`
    width: 1px;
    height: 40px;
    background: #D6DDEB;
`

export const InformationTitle = styled.b`
    color: var(--Neutrals-100, #25324B);
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 28.8px */
` 

export const InformationDesc = styled.p`
    color: var(--Neutrals-60, #7C8493);
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */
`

export const Line = styled.div`
    width: 1056px;
    height: 1px;
    background: #D6DDEB;
`

export const InformationWrapper = styled.div`
    display: flex;
`

export const InformationWrapperLeft = styled.div`
    width: 450px;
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
`

export const EmploymentRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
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
`

export const Skill = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: 0.5s;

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
    font-size: 20px;
    text-align: center;
    cursor: pointer;
    outline: none;
    color: #fff;
    background-color: #6E86FF;
    border: none;
    border-radius: 15px;
    box-shadow: 0 9px #999;
    width: 137px;
    height: 57px;

    &:active {
        background-color: #6E86FF;
        box-shadow: 0 5px #666;
        transform: translateY(4px);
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