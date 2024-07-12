import React from 'react'
import { ActivatedNavbar, ActivatedNavbarRight, CompanyName, Language, NavbarCenterContainer, NavbarContainer, NavbarLine, NavbarLink, SectionContainer } from './style'
import { Link, NavLink } from 'react-router-dom'
import { Dropdown, Menu, MenuItem } from '@mui/joy'
import { MenuButton } from '@mui/joy'

import downArrow from '../../assets/down-arrow.svg'
import CompanyLogo from '../../assets/navbar-logo.svg'
import downArrow2 from '../../assets/down-arrow2.svg'

function ActivatedUserNavbar() {
    return (
        <div style={{ height: '145.6px' }}>        
            <NavbarContainer>
                <NavbarCenterContainer style={{width: "1110px", justifyContent: "space-between"}}>
                    <SectionContainer>
                        <NavLink to={'/'}><img src={require('../../assets/logo.png')} alt="" /></NavLink>
                    </SectionContainer>

                    <SectionContainer>
                        <Dropdown className="dropdown">
                            <MenuButton sx={{ border: "none" }}>
                            <Language>
                                <div>ENGLISH</div>
                                <img src={downArrow} alt='' />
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
                                <MenuItem>한국어</MenuItem>
                                <MenuItem>Русский</MenuItem>
                                <MenuItem>O’zbekcha</MenuItem>
                                <MenuItem>Nepali</MenuItem>
                                <MenuItem>Filipino</MenuItem>
                                <MenuItem>Монгол хэл</MenuItem>
                                <MenuItem>Bahasa indonesia</MenuItem>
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
        </div>
    )
}

export default ActivatedUserNavbar
