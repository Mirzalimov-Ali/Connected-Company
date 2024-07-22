import React from 'react'
import Navbar from './home/navbar'
import { JobContainerTop, JobPostingContainer, JobPostingItem, JobPostingItembottom, JobPostingItemLineOne, JobPostingItemTop, JobPostingItemTopRight, JobPostingTopItem, JobPostingWrapper, JobPostsContainer, JobsContainer, JobTypeContainer, MobileJobPostingWrapper, PurpleButton } from './home/style'
import ActivatedUserNavbar from './home/activatedUserNavbar';


import Select, { selectClasses } from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';

const getRandomColor = () => {
    const colors = ['#AFBCFF', '#FECFF9', '#CDE8BF', '#FFECA7', '#D2C7DE', '#BDE3F6'];
    return colors[Math.floor(Math.random() * colors.length)];
};

function JobPostings() {
  return (
    <div>
        {/* <Navbar /> */}
        <ActivatedUserNavbar/>

        <JobsContainer>
            <JobPostingContainer>
                <JobPostingWrapper>
                    <h1>Job Posting Management</h1>

                    <JobContainerTop>
                        <JobPostingTopItem>
                            <div style={{background:"#6E86FF", display:"flex", justifyContent:"center", alignItems:"center", borderRadius:"4px", padding:"5px"}}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M23.526 33.3332C22.7849 33.3332 22.151 33.0693 21.6243 32.5415C21.0977 32.0137 20.8338 31.3804 20.8327 30.6415V23.5248C20.8327 22.7848 21.0966 22.1515 21.6243 21.6248C22.1521 21.0982 22.7855 20.8343 23.5243 20.8332H30.641C31.381 20.8332 32.0143 21.0971 32.541 21.6248C33.0677 22.1526 33.3316 22.7859 33.3327 23.5248V30.6415C33.3327 31.3815 33.0688 32.0148 32.541 32.5415C32.0132 33.0682 31.3799 33.3321 30.641 33.3332H23.526ZM23.526 19.1665C22.7849 19.1665 22.151 18.9026 21.6243 18.3748C21.0977 17.8471 20.8338 17.2137 20.8327 16.4748V9.35817C20.8327 8.61817 21.0966 7.98484 21.6243 7.45817C22.1521 6.9315 22.7855 6.66762 23.5243 6.6665H30.641C31.381 6.6665 32.0143 6.93039 32.541 7.45817C33.0677 7.98595 33.3316 8.61928 33.3327 9.35817V16.4748C33.3327 17.2148 33.0688 17.8482 32.541 18.3748C32.0132 18.9015 31.3799 19.1654 30.641 19.1665H23.526ZM9.35935 19.1665C8.61824 19.1665 7.98435 18.9026 7.45768 18.3748C6.93102 17.8471 6.66713 17.2137 6.66602 16.4748V9.35817C6.66602 8.61817 6.9299 7.98484 7.45768 7.45817C7.98546 6.9315 8.61879 6.66762 9.35768 6.6665H16.4743C17.2143 6.6665 17.8477 6.93039 18.3743 7.45817C18.901 7.98595 19.1649 8.61928 19.166 9.35817V16.4748C19.166 17.2148 18.9021 17.8482 18.3743 18.3748C17.8466 18.9015 17.2132 19.1654 16.4743 19.1665H9.35935ZM9.35935 33.3332C8.61824 33.3332 7.98435 33.0693 7.45768 32.5415C6.93102 32.0137 6.66713 31.3809 6.66602 30.6432V23.5265C6.66602 22.7865 6.9299 22.1532 7.45768 21.6265C7.98546 21.0998 8.61879 20.8359 9.35768 20.8348H16.4743C17.2143 20.8348 17.8477 21.0987 18.3743 21.6265C18.901 22.1543 19.1649 22.7876 19.166 23.5265V30.6432C19.166 31.3832 18.9021 32.0165 18.3743 32.5432C17.8466 33.0698 17.2132 33.3332 16.4743 33.3332H9.35935Z" fill="white"/>
                                </svg>
                            </div>
                            <div>
                                <b>1000</b>
                                <p>All</p>
                            </div>
                        </JobPostingTopItem>
                        <JobPostingTopItem>
                            <div style={{background:"#6E86FF", display:"flex", justifyContent:"center", alignItems:"center", borderRadius:"4px", padding:"5px"}}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M23.526 33.3332C22.7849 33.3332 22.151 33.0693 21.6243 32.5415C21.0977 32.0137 20.8338 31.3804 20.8327 30.6415V23.5248C20.8327 22.7848 21.0966 22.1515 21.6243 21.6248C22.1521 21.0982 22.7855 20.8343 23.5243 20.8332H30.641C31.381 20.8332 32.0143 21.0971 32.541 21.6248C33.0677 22.1526 33.3316 22.7859 33.3327 23.5248V30.6415C33.3327 31.3815 33.0688 32.0148 32.541 32.5415C32.0132 33.0682 31.3799 33.3321 30.641 33.3332H23.526ZM23.526 19.1665C22.7849 19.1665 22.151 18.9026 21.6243 18.3748C21.0977 17.8471 20.8338 17.2137 20.8327 16.4748V9.35817C20.8327 8.61817 21.0966 7.98484 21.6243 7.45817C22.1521 6.9315 22.7855 6.66762 23.5243 6.6665H30.641C31.381 6.6665 32.0143 6.93039 32.541 7.45817C33.0677 7.98595 33.3316 8.61928 33.3327 9.35817V16.4748C33.3327 17.2148 33.0688 17.8482 32.541 18.3748C32.0132 18.9015 31.3799 19.1654 30.641 19.1665H23.526ZM9.35935 19.1665C8.61824 19.1665 7.98435 18.9026 7.45768 18.3748C6.93102 17.8471 6.66713 17.2137 6.66602 16.4748V9.35817C6.66602 8.61817 6.9299 7.98484 7.45768 7.45817C7.98546 6.9315 8.61879 6.66762 9.35768 6.6665H16.4743C17.2143 6.6665 17.8477 6.93039 18.3743 7.45817C18.901 7.98595 19.1649 8.61928 19.166 9.35817V16.4748C19.166 17.2148 18.9021 17.8482 18.3743 18.3748C17.8466 18.9015 17.2132 19.1654 16.4743 19.1665H9.35935ZM9.35935 33.3332C8.61824 33.3332 7.98435 33.0693 7.45768 32.5415C6.93102 32.0137 6.66713 31.3809 6.66602 30.6432V23.5265C6.66602 22.7865 6.9299 22.1532 7.45768 21.6265C7.98546 21.0998 8.61879 20.8359 9.35768 20.8348H16.4743C17.2143 20.8348 17.8477 21.0987 18.3743 21.6265C18.901 22.1543 19.1649 22.7876 19.166 23.5265V30.6432C19.166 31.3832 18.9021 32.0165 18.3743 32.5432C17.8466 33.0698 17.2132 33.3332 16.4743 33.3332H9.35935Z" fill="white"/>
                                </svg>
                            </div>
                            <div>
                                <b>8000</b>
                                <p>In Progress</p>
                            </div>
                        </JobPostingTopItem>
                        <JobPostingTopItem>
                            <div style={{background:"#6E86FF", display:"flex", justifyContent:"center", alignItems:"center", borderRadius:"4px", padding:"5px"}}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M23.526 33.3332C22.7849 33.3332 22.151 33.0693 21.6243 32.5415C21.0977 32.0137 20.8338 31.3804 20.8327 30.6415V23.5248C20.8327 22.7848 21.0966 22.1515 21.6243 21.6248C22.1521 21.0982 22.7855 20.8343 23.5243 20.8332H30.641C31.381 20.8332 32.0143 21.0971 32.541 21.6248C33.0677 22.1526 33.3316 22.7859 33.3327 23.5248V30.6415C33.3327 31.3815 33.0688 32.0148 32.541 32.5415C32.0132 33.0682 31.3799 33.3321 30.641 33.3332H23.526ZM23.526 19.1665C22.7849 19.1665 22.151 18.9026 21.6243 18.3748C21.0977 17.8471 20.8338 17.2137 20.8327 16.4748V9.35817C20.8327 8.61817 21.0966 7.98484 21.6243 7.45817C22.1521 6.9315 22.7855 6.66762 23.5243 6.6665H30.641C31.381 6.6665 32.0143 6.93039 32.541 7.45817C33.0677 7.98595 33.3316 8.61928 33.3327 9.35817V16.4748C33.3327 17.2148 33.0688 17.8482 32.541 18.3748C32.0132 18.9015 31.3799 19.1654 30.641 19.1665H23.526ZM9.35935 19.1665C8.61824 19.1665 7.98435 18.9026 7.45768 18.3748C6.93102 17.8471 6.66713 17.2137 6.66602 16.4748V9.35817C6.66602 8.61817 6.9299 7.98484 7.45768 7.45817C7.98546 6.9315 8.61879 6.66762 9.35768 6.6665H16.4743C17.2143 6.6665 17.8477 6.93039 18.3743 7.45817C18.901 7.98595 19.1649 8.61928 19.166 9.35817V16.4748C19.166 17.2148 18.9021 17.8482 18.3743 18.3748C17.8466 18.9015 17.2132 19.1654 16.4743 19.1665H9.35935ZM9.35935 33.3332C8.61824 33.3332 7.98435 33.0693 7.45768 32.5415C6.93102 32.0137 6.66713 31.3809 6.66602 30.6432V23.5265C6.66602 22.7865 6.9299 22.1532 7.45768 21.6265C7.98546 21.0998 8.61879 20.8359 9.35768 20.8348H16.4743C17.2143 20.8348 17.8477 21.0987 18.3743 21.6265C18.901 22.1543 19.1649 22.7876 19.166 23.5265V30.6432C19.166 31.3832 18.9021 32.0165 18.3743 32.5432C17.8466 33.0698 17.2132 33.3332 16.4743 33.3332H9.35935Z" fill="white"/>
                                </svg>
                            </div>
                            <div>
                                <b>1000</b>
                                <p>Hiring Closed</p>
                            </div>
                        </JobPostingTopItem>
                    </JobContainerTop>
                </JobPostingWrapper>

                <MobileJobPostingWrapper>
                    <p>Job Posting Management</p>

                    <Select
                        placeholder="Select..."
                        indicator={<KeyboardArrowDown />}
                        sx={{
                            width: 240,
                            [`&.${selectClasses.indicator}`]: {
                                transition: '0.2s',
                            [`&.${selectClasses.expanded}`]: {
                                transform: 'rotate(-180deg)',
                            },
                            },
                        }}
                        >
                            <Option value="all">All</Option>
                            <Option value="progress">In Progress</Option>
                            <Option value="closed"> Hiring Closed</Option>
                    </Select>
                </MobileJobPostingWrapper>

                <JobPostsContainer>
                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <JobPostingItemLineOne>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer>In progress</JobTypeContainer>
                                </JobPostingItemLineOne>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>

                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer className='redButton'>Hiring Closed</JobTypeContainer>
                                </div>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>

                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer>In progress</JobTypeContainer>
                                </div>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>

                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer>In progress</JobTypeContainer>
                                </div>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>

                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer>In progress</JobTypeContainer>
                                </div>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>

                    <JobPostingItem borderColor={getRandomColor()}>
                        <JobPostingItemTop>
                            <div>
                                <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                                    <b>Senior UX Designer</b>
                                    <JobTypeContainer>In progress</JobTypeContainer>
                                </div>

                                <div style={{marginTop:"28px", display:"flex", gap:"16px"}}>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <path d="M19.25 9.1665C19.25 15.5832 11 21.0832 11 21.0832C11 21.0832 2.75 15.5832 2.75 9.1665C2.75 6.97847 3.61919 4.88005 5.16637 3.33287C6.71354 1.7857 8.81196 0.916504 11 0.916504C13.188 0.916504 15.2865 1.7857 16.8336 3.33287C18.3808 4.88005 19.25 6.97847 19.25 9.1665Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M11 11.9165C12.5188 11.9165 13.75 10.6853 13.75 9.1665C13.75 7.64772 12.5188 6.4165 11 6.4165C9.48122 6.4165 8.25 7.64772 8.25 9.1665C8.25 10.6853 9.48122 11.9165 11 11.9165Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <h5>South Korea</h5>
                                    </div>
                                    <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
                                            <g clip-path="url(#clip0_104_9076)">
                                                <path d="M17.875 3.4375H4.125C3.7453 3.4375 3.4375 3.7453 3.4375 4.125V17.875C3.4375 18.2547 3.7453 18.5625 4.125 18.5625H17.875C18.2547 18.5625 18.5625 18.2547 18.5625 17.875V4.125C18.5625 3.7453 18.2547 3.4375 17.875 3.4375Z" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M15.125 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M6.875 2.0625V4.8125" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M3.4375 7.5625H18.5625" stroke="#C5C9D6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_104_9076">
                                                    <rect width="22" height="22" fill="white"/>
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <h5>2024.09.09</h5>
                                    </div>
                                </div>

                            </div>
                            <JobPostingItemTopRight>
                                <div>
                                    <p>All Applicants</p>
                                    <p>3000</p>
                                </div>
                                <div>
                                    <p>Interview</p>
                                    <p>2000</p>
                                </div>
                                <div>
                                    <p>Finalist</p>
                                    <p>1000</p>
                                </div>
                            </JobPostingItemTopRight>
                        </JobPostingItemTop>
                        <div style={{color:"#6E86FF", fontWeight:"700", fontFamily:"Lato, sans-serif"}}>75%  to complete</div>
                        <div style={{position:"relative", width:"296px", height:"12px", background:"#E0E0E0", borderRadius:"25px"}}>
                            <div style={{background:"#6E86FF", position:"absolute", borderRadius:"25px", height:"100%", width:"96px"}}></div>
                        </div>

                        <JobPostingItembottom>
                            <PurpleButton>Edit</PurpleButton>
                            <PurpleButton>Open</PurpleButton>
                            <PurpleButton className='red-button'>Delete posting</PurpleButton>
                        </JobPostingItembottom>
                    </JobPostingItem>
                </JobPostsContainer>
            </JobPostingContainer>
        </JobsContainer>
    </div>
  )
}

export default JobPostings