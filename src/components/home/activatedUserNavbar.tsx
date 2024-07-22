import React, { useState } from 'react'
import { ActivatedNavbar, ActivatedNavbarRight, ChatImg, CompanyName, EnglishDownArrow, Language, NavbarBigContainer, NavbarCenterContainer, NavbarContainer, NavbarLine, NavbarLink, ProfileWrapper, ProfileWrapperMini, SectionContainer } from './style'
import { Link, NavLink } from 'react-router-dom'
import { Dropdown, Menu, MenuItem } from '@mui/joy'
import { MenuButton } from '@mui/joy'

import downArrow from '../../assets/down-arrow.svg'
import CompanyLogo from '../../assets/navbar-logo.svg'
import downArrow2 from '../../assets/down-arrow2.svg'
import { Languages } from './languages'

import chatIcon from '../../assets/chat-icon.svg'


import companyProfileImg from '../../assets/company-profile-icon.svg'
import personIcon from '../../assets/blue-person-icon.svg'
import dataIcon from '../../assets/data-icon.svg'
import blueMark from '../../assets/mark-icon.svg'
import chattingIcon from '../../assets/chat-icon.svg'
import settingIcon from '../../assets/blue-setting-icon.svg'
import logoutIcon from '../../assets/logout-icon.svg'


function ActivatedUserNavbar() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');

  const handleMenuItemClick = (language: string) => {
    setSelectedLanguage(language);
  };

  // Profile  
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleProfileLinkClick = () => {
    setIsProfileDropdownOpen(false); 
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };



    return (
        <NavbarBigContainer>        
            <NavbarContainer>
                <NavbarCenterContainer>
                    <SectionContainer>
                        <NavLink to={'/'}><img src={require('../../assets/logo.png')} alt="" /></NavLink>
                    </SectionContainer>
    
                    <SectionContainer>
                        <ChatImg src={chatIcon} alt="" />
                        {/* English */}
                        <Dropdown className="dropdown">
                            <MenuButton sx={{ border: "none" }}>
                            <Language>
                                <div>{selectedLanguage}</div>
                                <EnglishDownArrow src={downArrow} alt='' />
                            </Language>
                            </MenuButton>
                            <Menu
                                sx={{
                                    border: "none",
                                    fontFamily: "Montserrat",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    zIndex: '99999999'
                                }}
                            >
                                {Languages.map((language) => (
                                    <MenuItem key={language} onClick={() => handleMenuItemClick(language)}>
                                        {language}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Dropdown>
                        
                        {/* Profile */}
                        <ActivatedNavbar>
                            <img src={CompanyLogo} alt=""  className='hello'/>
                            {/* <ActivatedNavbarRight>
                                <div>
                                    <p>UrConnection</p>
                                    <img src={downArrow2} alt="" />
                                </div>
                                <CompanyName>Company</CompanyName>
                            </ActivatedNavbarRight> */}

                            <Dropdown
                                className="dropdown"
                                onOpen={() => setIsProfileDropdownOpen(true)}
                                onClose={() => setIsProfileDropdownOpen(false)}
                            >
                            <MenuButton
                                sx={{ 
                                    border: "none", 
                                    '&:hover': {
                                        background: 'transparent', 
                                    },
                                }}
                                onClick={toggleProfileDropdown}
                            >
                                <ActivatedNavbarRight style={{display: "flex"}}>
                                    <div>
                                        <p>UrConnection</p>
                                        <img src={downArrow2} alt="" />
                                    </div>
                                    <CompanyName>Company</CompanyName>
                                </ActivatedNavbarRight>
                            </MenuButton>
                            <Menu
                                sx={{
                                    border: "none",
                                    fontFamily: "Montserrat",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    zIndex: "99999999",
                                    borderRadius: '14px',
                                    padding: '-10px'
                                }}
                            >
                                <MenuItem sx={{ padding: '0', borderRadius: '14px', background: '#fff'}}>
                                    <ProfileWrapper>
                                        <Link
                                            to={"/application"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={companyProfileImg}
                                                    alt=""
                                                />
                                                <p>Company Profile</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/job-postings/step1"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={personIcon}
                                                    alt=""
                                                />
                                                <p>Post a Job</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/jop-posting-step1"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={personIcon}
                                                    alt=""
                                                />
                                                <p>All Applicants</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/application"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={dataIcon}
                                                    alt=""
                                                />
                                                <p>Job Statistics</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/application"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={dataIcon}
                                                    alt=""
                                                />
                                                <p>Recruitment Status</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/saved-applicants"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={blueMark}
                                                    alt=""
                                                />
                                                <p>Saved Applicants</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/job-offer"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={chattingIcon}
                                                    alt=""
                                                />
                                                <p>Job Offer</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <Link
                                            to={"/settings"}
                                            style={{ textDecoration: 'none' }}
                                            onClick={handleProfileLinkClick}
                                        >
                                            <ProfileWrapperMini>
                                                <img
                                                    src={settingIcon}
                                                    alt=""
                                                />
                                                <p>Settings</p>
                                            </ProfileWrapperMini>
                                        </Link>
                                        <ProfileWrapperMini>
                                            <img
                                                src={logoutIcon}
                                                alt=""
                                            />
                                            <p>Log Out</p>
                                        </ProfileWrapperMini>
                                    </ProfileWrapper>
                                </MenuItem>
                            </Menu>
                        </Dropdown>
                        </ActivatedNavbar>
                    </SectionContainer>
                </NavbarCenterContainer>




                <SectionContainer><NavbarLine style={{marginBottom: "-5px"}}/></SectionContainer>




                <NavbarCenterContainer style={{justifyContent: 'flex-start'}}>
                        <SectionContainer>
                            <Link
                                to={'/jobs'}
                                style={{textDecoration: 'none'}}
                            >
                                <NavbarLink>Jobs</NavbarLink>
                            </Link>
                            <Link
                                to={'/mutch-up'}
                                style={{textDecoration: 'none'}}
                            >
                                <NavbarLink>Mutch Up</NavbarLink>
                            </Link>
                            <Link
                                to={'/visa'}
                                style={{textDecoration: 'none'}}
                            >
                                <NavbarLink>Visa</NavbarLink>
                            </Link>
                        </SectionContainer>
                </NavbarCenterContainer>
            </NavbarContainer>
        </NavbarBigContainer>
    )
}

export default ActivatedUserNavbar
