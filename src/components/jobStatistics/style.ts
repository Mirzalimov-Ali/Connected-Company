import styled from "styled-components";

export const Container = styled.div`
    min-height: 100vh;
    background: var(--white, #F8F8FF);
    display: flex;
    flex-direction: column;
`

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin: 100px auto;
    width: 1120px;

    @media only screen and (max-width: 1130px) {
        width: 864px;
    }
`

export const Title = styled.div`
    color: #000;
    font-family: 'Pretendard-Regular';
    font-size: 40px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin-bottom: 20px;
`

export const Desc = styled.p`
    color: var(--Neutrals-60, var(--gray, #7C8493));
    font-family: 'Pretendard-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 160%;
    margin-bottom: -30px;
`

export const B = styled.b`
    color: var(--Neutrals-100, #25324B);
    font-feature-settings: 'cv11' on;
    font-family: 'Pretendard';
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 28.8px */
`