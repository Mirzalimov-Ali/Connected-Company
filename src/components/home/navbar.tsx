import React from 'react'
import { EnglishDownArrow, Language, NavbarBigContainer, NavbarCenterContainer, NavbarContainer, NavbarLine, NavbarLink, SectionContainer } from './style'
import { Link, NavLink } from 'react-router-dom'
import { Dropdown, Menu, MenuItem } from '@mui/joy'
import { MenuButton } from '@mui/joy'

import downArrow from '../../assets/down-arrow.svg'

function Navbar() {
    return (
        <NavbarBigContainer>        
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
                                <MenuItem>한국어</MenuItem>
                                <MenuItem>Русский</MenuItem>
                                <MenuItem>O’zbekcha</MenuItem>
                                <MenuItem>Nepali</MenuItem>
                                <MenuItem>Filipino</MenuItem>
                                <MenuItem>Монгол хэл</MenuItem>
                                <MenuItem>Bahasa indonesia</MenuItem>
                            </Menu>
                        </Dropdown>
                        <Link
                            to={'/profile'}
                            style={{textDecoration: 'none'}}
                        >
                            <NavbarLink>Profile</NavbarLink>
                        </Link>
                        <Link
                            to={'https://connected-1st.netlify.app'}
                            style={{textDecoration: 'none'}}
                        >
                            <NavbarLink>For Employee</NavbarLink>
                        </Link>
                    </SectionContainer>
                </NavbarCenterContainer>

                <SectionContainer><NavbarLine style={{marginTop: "10px", marginBottom: "-5px"}}/></SectionContainer>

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

export default Navbar
