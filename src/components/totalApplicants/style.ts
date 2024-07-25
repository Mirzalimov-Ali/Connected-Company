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
    align-items: center;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 100px;
`

export const TotalApplicantsWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 1119px;
    background: var(--Neutrals-0, #FFF);
    height: 163px;
    user-select: none;

    @media only screen and (max-width: 1130px) {
        width: 927px;
    }
`

export const TotalApplicantsWrapperTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 32px;
`

export const TotalText = styled.p`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard-Regular';
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 28.8px */
`

export const TotalApplicantsTopRight = styled.div`
    display: flex;
    gap: 6px;
`

export const SearchApplicantsInput = styled.input`
    width: 314px;
    height: 53px;
    display: flex;
    justify-content: center;
    align-items: center;

    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; /* 28.8px */

    padding-left: 50px;
    padding-right: 10px;

    border-radius: 8px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    *:focus {
        outline-style: groove;
    }
`

export const FilterButton = styled.button`
    width: 106px;
    height: 53px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-radius: 8px;
    border: 1px solid var(--Neutrals-20, #D6DDEB);
    background: var(--Neutrals-0, #FFF);
    justify-content: center;
    cursor: pointer;

    p {
        color: var(--Neutrals-100, #25324B);
        font-family: 'Pretendard-Regular';
        font-size: 18px;
        font-style: normal;
        font-weight: 500;
        line-height: 160%; /* 28.8px */
    }
`

export const TotalApplicantsWrapperBottom = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    height: 61px;
    border: 1px solid var(--Lights-Border, #D6DDEB);
    padding: 0 16px;
`

export const TotalApplicantsBottomText = styled.p`
    color: var(--Neutrals-60, var(--gray, #7C8493));
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 160%; 
`

export const TotalApplicantsDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 24px;
    width: 300px;
`

export const TotalApplicantsBox = styled.div`
    display: flex;
    gap: 6px;
    align-items: center;

    &.level {
        width: 136px;
    }
    &.stage {
        width: 150px;
    }
    &.date {
        width: 166px;
    }
    &.role {
        width: 170px;
    }
    cursor: pointer;
`

export const TotalTableContainer = styled.table`
    display: flex;
    flex-direction: column;
    width: 1119px;
    border: 1px solid var(--Lights-Border, #D6DDEB);

    @media only screen and (max-width: 1130px) {
        width: 927px;
    }
`

export const TableRow = styled.div`
    display: flex;
    padding: 16px;
    align-items: center;
    height: 85px;
    background: white;
`

export const Profile = styled.div`
    min-width: 40px;
    min-height: 40px;
    border-radius: 50%;
    background: gainsboro;
`

export const TableText = styled.p`
    color: var(--Neutrals-100, #25324B);
    font-family: Epilogue;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%; /* 25.6px */
`

export const StageWrapper = styled.div`
    display: flex;
    padding: 6px 10px;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
`

export const SeeApplicationButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background: var(--pastel-blue, #6E86FF);
    border: none;
    color: var(--white, #F8F8FF);
    text-align: center;
    font-family: 'Pretendard-Regular';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%; /* 28.8px */
    cursor: pointer;
    width: 170px;
    height: 53px;
`