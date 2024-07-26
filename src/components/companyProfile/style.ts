import styled from "styled-components";

export const Container = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #F8F8FF;
`

export const Wrapper = styled.div`
    margin: 100px auto;

    display: flex;
    flex-direction: column;
    align-items: center;

    background: #FFF;
    width: 1120px;

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }
`

export const CompanyData = styled.div`
    display: flex;
    width: 1120px;
    padding: 24px 32px;
    align-items: center;
    gap: 24px;
    background: var(--Neutrals-0, #FFF);
    box-shadow: 0px -1px 0px 0px #D6DDEB inset;

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }
`

export const CompanyData_Left = styled.div` 
    display: flex;

    .img {
        width: 189px;
        margin-left: -50px;
    }
`

export const EditButton = styled.button`
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;

    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);

    z-index: 1;
    cursor: pointer;

    &:hover {
        background: gainsboro;
    }
`

export const CompanyData_Right = styled.div`
    display: flex;
    flex-direction: column;
    gap: 13px;
`

export const CompanyTitle = styled.h1`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 36px;
    font-style: normal;
    font-weight: 600;
    line-height: 110%; /* 39.6px */
`

export const CompanyData_Right_LineOne = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: space-between;
`

export const SettingButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    width: 189px;
    height: 50px;
    border-radius: 8px;
    border: 1px solid var(--Brands-Secondary, #CCCCF5);
    cursor: pointer;
    color: var(--pastel-blue, #6E86FF);
    text-align: center;

    /* Button / Normal */
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%; /* 25.6px */

    &:hover {
        background: #6E86FF;
        color: #fff;
        svg > path {
            stroke: #fff;
        }
    }
`

export const Homepage = styled.p`
    color: var(--pastel-blue, #6E86FF);
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */
` 

export const DataDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 40px;
`

export const DataLine = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
`

export const DataLeft = styled.div`
    border-radius: 50%;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    width: 44px;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const P = styled.p`
    color: var(--Neutrals-80, #515B6F);
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 25.6px */

    &.long {
        width: 100%;
        margin-top: 21.5px;
    }
`

export const EditButtonImg = styled.img`
    max-width: 20px;
    margin-left: 0;
    position: absolute;
`

export const Title = styled.h3`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 28.8px */
`

export const Wrapper2 = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 24px 32px;

    @media only screen and (max-width: 1130px) {
        width: 928px;
    }
`

export const Line = styled.div`
    height: 1px;
    width: 100%;
    background: var(--Neutrals-20, #D6DDEB);
`

export const ContactWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    width: 500px;
`

export const ContactBox = styled.button`
    display: flex;
    padding: 8px;
    align-items: center;
    /* justify-content: center; */
    gap: 16px;
    border: 1px solid var(--pastel-blue, #6E86FF);
    background: none;
    border-radius: 6px;

    color: var(--pastel-blue, #6E86FF);

    /* Body/Normal - Medium */
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%; /* 25.6px */

    &:hover {
        background: #6E86FF;
        color: #fff;
        cursor: pointer;
        svg > path, g > path {
            stroke: #fff;
        }
    }
`

export const SpaceBetween = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
`

export const ButtonWrapper = styled.div`
    display: flex;
    gap: 8px;
`

export const CompanyImgWrapper = styled.div`
    display: flex;
    gap: 12px;
    margin-top: 21px;
`

export const CompanyImgWrapperRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`

export const BenefitWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
`

export const BenefitBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    b {
        margin-top: 12px;
        color: var(--Neutrals-100, #25324B);
        font-feature-settings: 'cv11' on;
        font-family: 'Pretendard-Regular';
        font-size: 20px;
        font-style: normal;
        font-weight: 600;
        line-height: 120%; /* 24px */
    }
    p {
        width: 333px;
        @media only screen and (max-width: 1130px) {
            width: 277px;
        }
    }
    img {
        width: 48px;
    }
`

export const ShowAllJobs = styled.div`
    display: flex;
    gap: 16px;
    align-items: center;

    color: var(--pastel-blue, #6E86FF);
    text-align: center;

    /* Body/Normal - SemiBold */
    font-family: 'Epilogue';
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%; /* 25.6px */

    &:hover {
        text-decoration: underline;
        cursor: pointer;
    }
`

export const PositionWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`

export const PositionItem = styled.div`
    width: 100%;
    height: 143px;
    border-radius: 12px;
    box-shadow: var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-400) var(--sds-size-depth-negative-200) var(--sds-color-black-200), var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-100) var(--sds-color-black-100);

    display: flex;
    gap: 24px;
    padding: 24px;
    align-items: start;

    border-radius: 12px;
    border: 1px solid #D6DDEB;
    background: var(--Neutrals-0, #FFF);
`

export const Position_Right = styled.div`
    display: flex;
    flex-direction: column;
    gap: 7px;
`

export const Position_Title = styled.h4`
    color: var(--Neutrals-100, #25324B);
    font-family: 'Pretendard-Regular';
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
`

export const Position_Right_LineTwo = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;

    p {
        color: var(--Neutrals-60, var(--gray, #7C8493));
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 400;
        line-height: 160%; /* 28.8px */
    }
`


export const PositionColorfulWrapper = styled.div`
    display: flex;
    gap: 8px;
    align-items: center;
`

export const VerticalLine = styled.div`
    width: 1px;
    height: 28px;
    align-self: stretch;
    background: var(--Neutrals-20, #D6DDEB);
`

export const ColorfulItem = styled.div`
    display: flex;
    height: 28px;
    padding: 6px 10px;
    justify-content: center;
    align-items: center;
    border-radius: 15px;

    color: var(--black-main, #161C1C);
    font-family: 'Pretendard-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 22.4px */
`