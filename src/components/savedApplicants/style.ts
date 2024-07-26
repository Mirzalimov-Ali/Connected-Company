import styled from "styled-components";

export const Container = styled.div`
    min-height: 100vh;
    background: #F8F8FF;
    display: flex;
    flex-direction: column;
`

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    margin: 100px auto;
    width: 1123px;
    gap: 23px;
`

export const WrapperTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 32px;
    background: var(--Neutrals-0, #FFF);
    width: 100%;
`

export const RowWrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
`

export const RowBox = styled.div`
    display: flex;
    align-items: center;
`