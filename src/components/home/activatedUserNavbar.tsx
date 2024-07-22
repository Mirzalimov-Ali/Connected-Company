import React, { useState } from 'react'
import { ActivatedNavbar, ActivatedNavbarRight, CompanyName, EnglishDownArrow, Language, NavbarBigContainer, NavbarCenterContainer, NavbarContainer, NavbarLine, NavbarLink, SectionContainer } from './style'
import { Link, NavLink } from 'react-router-dom'
import { Dropdown, Menu, MenuItem } from '@mui/joy'
import { MenuButton } from '@mui/joy'

import downArrow from '../../assets/down-arrow.svg'
import CompanyLogo from '../../assets/navbar-logo.svg'
import downArrow2 from '../../assets/down-arrow2.svg'
import { Languages } from './languages'

import chatIcon from '../../assets/chat-icon.svg'


function ActivatedUserNavbar() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');

  const handleMenuItemClick = (language: string) => {
    setSelectedLanguage(language);
  };

    return (
        <NavbarBigContainer>        
            <NavbarContainer>
                <NavbarCenterContainer>
                    <SectionContainer>
                        <NavLink to={'/'}><img src={require('../../assets/logo.png')} alt="" /></NavLink>
                    </SectionContainer>
    
                    <SectionContainer>
                        <img src={chatIcon} alt="" />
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
                                {/* <MenuItem onClick={() => handleMenuItemClick('ENGLISH')}>ENGLISH</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('한국어')}>한국어</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('Русский')}>Русский</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('O’zbekcha')}>O’zbekcha</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('Nepali')}>Nepali</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('Filipino')}>Filipino</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('Монгол хэл')}>Монгол хэл</MenuItem>
                                <MenuItem onClick={() => handleMenuItemClick('Bahasa indonesia')}>Bahasa indonesia</MenuItem> */}
                                {Languages.map((language) => (
                                    <MenuItem key={language} onClick={() => handleMenuItemClick(language)}>
                                        {language}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Dropdown>
                        <ActivatedNavbar>
                            <img src={CompanyLogo} alt="" />
                            <ActivatedNavbarRight>
                                <div>
                                    <p>UrConnection</p>
                                    <img src={downArrow2} alt="" />
                                </div>
                                <CompanyName>Company</CompanyName>
                            </ActivatedNavbarRight>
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
