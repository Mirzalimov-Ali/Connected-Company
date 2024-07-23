import React from 'react'
import { Avatar, B, BlueLink, Container, Country, DetailsBox, DetailsWrapper, GrayText, JobWrapper, JobWrapperBottom, JobWrapperDiv, JobWrapperLine, JobWrapperTop, Left, LeftPurple, Name, NameWrapper, OpenButton, ProfileImg, ScheduleButton, ScheduleWrapper, SocialLinksWrapper, Title, Value, Wrapper } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'
import { useParams } from 'react-router-dom'
import { totalApplicantsMock } from '../mockData/totalApplicants'

import chatIcon from '../../assets/blue-chat-img.svg'

function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const data = totalApplicantsMock.find((value) => value.id === parseInt(id || '', 10));

  return (
    <Container>
      <ActivatedUserNavbar/>
      <Wrapper>
        <Left>
          <LeftPurple/>
          <ProfileImg><Avatar/></ProfileImg>
          <NameWrapper>
            <Name>{data?.fullName}</Name>
            <Country>Indian</Country>
          </NameWrapper>
          <div style={{padding: '0 13px'}}>
            <JobWrapper>
              <JobWrapperTop>
                <p>Applied Jobs</p>
                <span>2 days ago</span>
              </JobWrapperTop>

              <JobWrapperLine/>

              <JobWrapperBottom>
                <B>Product Development</B>
                <JobWrapperDiv>
                  <p>{data?.jobRole}</p>
                  <div/>
                  <p>Full-Time</p>
                </JobWrapperDiv>
              </JobWrapperBottom>
            </JobWrapper>

            <ScheduleWrapper>
              <ScheduleButton>Schedule Interview</ScheduleButton>
              <ScheduleButton className='chat-icon'><img src={chatIcon} alt="" /></ScheduleButton>
            </ScheduleWrapper>

            <DetailsWrapper>
              <Title>Additional details</Title>

              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M7.5 21C3.5 21 2.5 20 2.5 16V8C2.5 4 3.5 3 7.5 3H17.5C21.5 3 22.5 4 22.5 8V16C22.5 20 21.5 21 17.5 21H7.5Z" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14.5 8H19.5" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M15.5 12H19.5" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M17.5 16H19.5" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M8.99994 11.2899C8.00031 11.2899 7.18994 10.4796 7.18994 9.47992C7.18994 8.48029 8.00031 7.66992 8.99994 7.66992C9.99958 7.66992 10.8099 8.48029 10.8099 9.47992C10.8099 10.4796 9.99958 11.2899 8.99994 11.2899Z" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12.5 16.3298C12.36 14.8798 11.21 13.7398 9.76 13.6098C9.26 13.5598 8.75 13.5598 8.24 13.6098C6.79 13.7498 5.64 14.8798 5.5 16.3298" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <GrayText>Current Visa</GrayText>
                <Value>D10</Value>
              </DetailsBox>

              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M7.5 20.5C4.5 20.5 2.5 19 2.5 15.5V8.5C2.5 5 4.5 3.5 7.5 3.5H17.5C20.5 3.5 22.5 5 22.5 8.5V15.5C22.5 19 20.5 20.5 17.5 20.5H7.5Z" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M17.5 9L14.37 11.5C13.34 12.32 11.65 12.32 10.62 11.5L7.5 9" stroke="#7C8493" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <GrayText>Email</GrayText>
                <Value>jakegyll@email.com</Value>
              </DetailsBox>

              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <path d="M22.22 19.42C22.05 19.78 21.83 20.12 21.54 20.44C21.05 20.98 20.51 21.37 19.9 21.62C19.3 21.87 18.65 22 17.95 22C16.93 22 15.84 21.76 14.69 21.27C13.54 20.78 12.39 20.12 11.25 19.29C10.1 18.45 9.01 17.52 7.97 16.49C6.94 15.45 6.01 14.36 5.18 13.22C4.36 12.08 3.7 10.94 3.22 9.81C2.74 8.67 2.5 7.58 2.5 6.54C2.5 5.86 2.62 5.21 2.86 4.61C3.1 4 3.48 3.44 4.01 2.94C4.65 2.31 5.35 2 6.09 2C6.37 2 6.65 2.06 6.9 2.18C7.16 2.3 7.39 2.48 7.57 2.74L9.89 6.01C10.07 6.26 10.2 6.49 10.29 6.71C10.38 6.92 10.43 7.13 10.43 7.32C10.43 7.56 10.36 7.8 10.22 8.03C10.09 8.26 9.9 8.5 9.66 8.74L8.9 9.53C8.79 9.64 8.74 9.77 8.74 9.93C8.74 10.01 8.75 10.08 8.77 10.16C8.8 10.24 8.83 10.3 8.85 10.36C9.03 10.69 9.34 11.12 9.78 11.64C10.23 12.16 10.71 12.69 11.23 13.22C11.77 13.75 12.29 14.24 12.82 14.69C13.34 15.13 13.77 15.43 14.11 15.61C14.16 15.63 14.22 15.66 14.29 15.69C14.37 15.72 14.45 15.73 14.54 15.73C14.71 15.73 14.84 15.67 14.95 15.56L15.71 14.81C15.96 14.56 16.2 14.37 16.43 14.25C16.66 14.11 16.89 14.04 17.14 14.04C17.33 14.04 17.53 14.08 17.75 14.17C17.97 14.26 18.2 14.39 18.45 14.56L21.76 16.91C22.02 17.09 22.2 17.3 22.31 17.55C22.41 17.8 22.47 18.05 22.47 18.33C22.47 18.69 22.39 19.06 22.22 19.42Z" stroke="#7C8493" stroke-width="1.5"/>
                </svg>
                <GrayText>Phone</GrayText>
                <Value>+82 1245 572 135</Value>
              </DetailsBox>
            </DetailsWrapper>

            <Title style={{marginTop: "25px"}}>Social Links</Title>

            <SocialLinksWrapper>
              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <g clip-path="url(#clip0_241_6577)">
                    <path d="M16.5 4H8.5C6.29086 4 4.5 5.79086 4.5 8V16C4.5 18.2091 6.29086 20 8.5 20H16.5C18.7091 20 20.5 18.2091 20.5 16V8C20.5 5.79086 18.7091 4 16.5 4Z" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.5 15C14.1569 15 15.5 13.6569 15.5 12C15.5 10.3431 14.1569 9 12.5 9C10.8431 9 9.5 10.3431 9.5 12C9.5 13.6569 10.8431 15 12.5 15Z" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M17 7.5V7.501" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_241_6577">
                      <rect width="24" height="24" fill="white" transform="translate(0.5)"/>
                    </clipPath>
                  </defs>
                </svg>
                <GrayText>Instagram</GrayText>
              </DetailsBox>
              <BlueLink>instagram.com/{data?.fullName}</BlueLink>

              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <g clip-path="url(#clip0_241_6586)">
                    <path d="M22.5 4.01001C21.5 4.50001 20.52 4.69901 19.5 5.00001C18.379 3.73501 16.717 3.66501 15.12 4.26301C13.523 4.86101 12.477 6.32301 12.5 8.00001V9.00001C9.255 9.08301 6.365 7.60501 4.5 5.00001C4.5 5.00001 0.318 12.433 8.5 16C6.628 17.247 4.761 18.088 2.5 18C5.808 19.803 9.413 20.423 12.534 19.517C16.114 18.477 19.056 15.794 20.185 11.775C20.5218 10.5527 20.689 9.28987 20.682 8.02201C20.68 7.77301 22.192 5.25001 22.5 4.00901V4.01001Z" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_241_6586">
                      <rect width="24" height="24" fill="white" transform="translate(0.5)"/>
                    </clipPath>
                  </defs>
                </svg>
                <GrayText>Twitter</GrayText>
              </DetailsBox>
              <BlueLink>twitter.com/{data?.fullName}</BlueLink>

              <DetailsBox>
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                  <g clip-path="url(#clip0_241_6593)">
                    <path d="M12.5 21C17.4706 21 21.5 16.9706 21.5 12C21.5 7.02944 17.4706 3 12.5 3C7.52944 3 3.5 7.02944 3.5 12C3.5 16.9706 7.52944 21 12.5 21Z" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4.1001 9H20.9001" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4.1001 15H20.9001" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.0002 3C10.3155 5.69961 9.42236 8.81787 9.42236 12C9.42236 15.1821 10.3155 18.3004 12.0002 21" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M13 3C14.6847 5.69961 15.5778 8.81787 15.5778 12C15.5778 15.1821 14.6847 18.3004 13 21" stroke="#7C8493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_241_6593">
                      <rect width="24" height="24" fill="white" transform="translate(0.5)"/>
                    </clipPath>
                  </defs>
                </svg>
                <GrayText>Portfolio</GrayText>
              </DetailsBox>
              <BlueLink>www.{data?.fullName}.com</BlueLink>
            </SocialLinksWrapper>
            <OpenButton>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <g clip-path="url(#clip0_241_6603)">
                  <path d="M5 5V21" stroke="#658987" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M19 5V14" stroke="#658987" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M5 4.9996C5.93464 4.08346 7.19124 3.57031 8.5 3.57031C9.80876 3.57031 11.0654 4.08346 12 4.9996C12.9346 5.91573 14.1912 6.42888 15.5 6.42888C16.8088 6.42888 18.0654 5.91573 19 4.9996" stroke="#658987" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M5 13.9996C5.93464 13.0835 7.19124 12.5703 8.5 12.5703C9.80876 12.5703 11.0654 13.0835 12 13.9996C12.9346 14.9157 14.1912 15.4289 15.5 15.4289C16.8088 15.4289 18.0654 14.9157 19 13.9996" stroke="#658987" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                  <clipPath id="clip0_241_6603">
                    <rect width="24" height="24" fill="white"/>
                  </clipPath>
                </defs>
              </svg>
              <p>OPEN FOR OPPORTUNITIES</p>
            </OpenButton>
          </div>
          </Left>
      </Wrapper>
    </Container>
  )
}

export default UserProfile