import React from 'react'
import { BenefitBox, BenefitWrapper, ButtonWrapper, ColorfulItem, CompanyData, CompanyData_Left, CompanyData_Right, CompanyData_Right_LineOne, CompanyImgWrapper, CompanyImgWrapperRight, CompanyTitle, ContactBox, ContactWrapper, Container, DataDiv, DataLeft, DataLine, EditButton, EditButtonImg, Homepage, Line, P, Position_Right, Position_Right_LineTwo, Position_Title, PositionColorfulWrapper, PositionItem, PositionWrapper, SettingButton, ShowAllJobs, SpaceBetween, Title, VerticalLine, Wrapper, Wrapper2 } from './style'
import ActivatedUserNavbar from '../home/activatedUserNavbar'

import logo from '../../assets/navbar-logo.svg'
import edit from '../../assets/edit-icon.svg'
import plus from '../../assets/blue-add-icon.svg'

import companyImg1 from '../../assets/company-img-1.png'
import companyImg2 from '../../assets/company-img-2.png'
import companyImg3 from '../../assets/company-img-3.png'
import companyImg4 from '../../assets/company-img-4.png'

import heartIcon from '../../assets/Health-icon.svg'
import vacationIcon from '../../assets/vacation-icon.svg'
import skill from '../../assets/development-icon.svg'

import positionImg from '../../assets/position-img.png'


function CompanyProfile() {
  return (
    <Container>
        <ActivatedUserNavbar/>

        <Wrapper>
            <CompanyData>
                <CompanyData_Left>
                    <EditButton>
                        <EditButtonImg src={edit} alt="" />
                    </EditButton>
                    <img src={logo} alt="" className='img'/>
                </CompanyData_Left>

                <CompanyData_Right>
                    <CompanyData_Right_LineOne>
                        <CompanyTitle>URconnection</CompanyTitle>
                        <SettingButton>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                                <path d="M8.60417 4.0975C8.95917 2.63417 11.0408 2.63417 11.3958 4.0975C11.4491 4.31733 11.5535 4.52148 11.7006 4.69333C11.8477 4.86518 12.0332 4.99988 12.2422 5.08645C12.4512 5.17303 12.6776 5.20904 12.9032 5.19156C13.1287 5.17407 13.3469 5.10359 13.54 4.98583C14.8258 4.2025 16.2983 5.67417 15.515 6.96083C15.3974 7.15388 15.327 7.37195 15.3096 7.59731C15.2922 7.82267 15.3281 8.04897 15.4146 8.25782C15.5011 8.46666 15.6356 8.65215 15.8073 8.79921C15.9789 8.94627 16.1829 9.05075 16.4025 9.10417C17.8658 9.45917 17.8658 11.5408 16.4025 11.8958C16.1827 11.9491 15.9785 12.0535 15.8067 12.2006C15.6348 12.3477 15.5001 12.5332 15.4135 12.7422C15.327 12.9512 15.291 13.1776 15.3084 13.4032C15.3259 13.6287 15.3964 13.8469 15.5142 14.04C16.2975 15.3258 14.8258 16.7983 13.5392 16.015C13.3461 15.8974 13.1281 15.827 12.9027 15.8096C12.6773 15.7922 12.451 15.8281 12.2422 15.9146C12.0333 16.0011 11.8479 16.1356 11.7008 16.3073C11.5537 16.4789 11.4492 16.6829 11.3958 16.9025C11.0408 18.3658 8.95917 18.3658 8.60417 16.9025C8.5509 16.6827 8.44648 16.4785 8.29941 16.3067C8.15233 16.1348 7.96676 16.0001 7.75779 15.9135C7.54882 15.827 7.32236 15.791 7.09685 15.8084C6.87133 15.8259 6.65313 15.8964 6.46 16.0142C5.17417 16.7975 3.70167 15.3258 4.485 14.0392C4.60258 13.8461 4.67296 13.6281 4.6904 13.4027C4.70785 13.1773 4.67187 12.951 4.58539 12.7422C4.49892 12.5333 4.36438 12.3479 4.19273 12.2008C4.02107 12.0537 3.81714 11.9492 3.5975 11.8958C2.13417 11.5408 2.13417 9.45917 3.5975 9.10417C3.81733 9.0509 4.02148 8.94648 4.19333 8.79941C4.36518 8.65233 4.49988 8.46676 4.58645 8.25779C4.67303 8.04882 4.70904 7.82236 4.69156 7.59685C4.67407 7.37133 4.60359 7.15313 4.48583 6.96C3.7025 5.67417 5.17417 4.20167 6.46083 4.985C7.29083 5.49167 8.37417 5.04333 8.60417 4.0975Z" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12.5 10.5C12.5 11.163 12.2366 11.7989 11.7678 12.2678C11.2989 12.7366 10.663 13 10 13C9.33696 13 8.70107 12.7366 8.23223 12.2678C7.76339 11.7989 7.5 11.163 7.5 10.5C7.5 9.83696 7.76339 9.20107 8.23223 8.73223C8.70107 8.26339 9.33696 8 10 8C10.663 8 11.2989 8.26339 11.7678 8.73223C12.2366 9.20107 12.5 9.83696 12.5 10.5V10.5Z" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <p>Profile Settings</p>
                        </SettingButton>
                    </CompanyData_Right_LineOne>
                    <Homepage>https://urconnection.co.kr</Homepage>
                    <DataDiv>
                        <DataLine>
                            <DataLeft>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                    <path d="M8.4678 8.8947L8.46555 8.89653L8.46341 8.89861L8.4678 8.8947ZM18.4219 8.70817C18.3523 8.64111 18.2751 8.58244 18.1919 8.53336C18.0741 8.46402 17.9433 8.41958 17.8076 8.4028C17.672 8.38601 17.5343 8.39723 17.4031 8.43577C17.272 8.4743 17.1501 8.53933 17.0451 8.62683C16.9401 8.71433 16.8541 8.82245 16.7925 8.9445C16.448 9.62319 15.9729 10.2272 15.3945 10.7218C15.483 10.2234 15.5276 9.71825 15.5278 9.21207C15.5297 7.67217 15.1234 6.15928 14.3505 4.82743C13.5775 3.49558 12.4654 2.39235 11.1274 1.63007C10.98 1.54651 10.8138 1.50178 10.6444 1.50005C10.475 1.49833 10.3079 1.53967 10.1588 1.62021C10.0098 1.70074 9.88362 1.81783 9.7922 1.96048C9.70078 2.10313 9.6471 2.26666 9.6362 2.43574C9.58024 3.38391 9.33236 4.31085 8.90759 5.1604C8.48282 6.00995 7.88999 6.76442 7.16503 7.3781L6.93456 7.5656C6.17648 8.07569 5.50546 8.7045 4.94726 9.4279C4.07958 10.521 3.47851 11.8012 3.19172 13.1671C2.90493 14.5329 2.94031 15.9468 3.29506 17.2966C3.6498 18.6464 4.31415 19.8949 5.23543 20.9433C6.1567 21.9916 7.30956 22.8109 8.60257 23.3361C8.75439 23.3981 8.91914 23.4219 9.08229 23.4052C9.24545 23.3885 9.40198 23.3319 9.5381 23.2404C9.67422 23.1489 9.78573 23.0254 9.8628 22.8806C9.93987 22.7358 9.98013 22.5743 9.98003 22.4103C9.97932 22.3042 9.96252 22.1989 9.93023 22.0978C9.7065 21.2568 9.64208 20.3814 9.74028 19.5168C10.6865 21.3015 12.2054 22.7162 14.0528 23.5334C14.2783 23.6342 14.5332 23.6478 14.7681 23.5715C16.2277 23.1004 17.5425 22.2639 18.5878 21.1415C19.633 20.0191 20.3739 18.6481 20.74 17.1588C21.1061 15.6694 21.0853 14.1112 20.6796 12.6321C20.2739 11.153 19.4967 9.80227 18.4219 8.70817ZM14.5171 21.5392C13.6454 21.0975 12.8765 20.4772 12.2603 19.7187C11.6441 18.9602 11.1944 18.0806 10.9405 17.1369C10.8629 16.8191 10.8029 16.4974 10.7608 16.173C10.7322 15.9665 10.6398 15.774 10.4965 15.6226C10.3532 15.4711 10.1661 15.3682 9.96146 15.3283C9.89841 15.3159 9.8343 15.3096 9.77003 15.3097C9.59427 15.3097 9.42161 15.356 9.26944 15.4439C9.11728 15.5319 8.991 15.6584 8.90333 15.8107C8.0736 17.2419 7.65633 18.8748 7.69776 20.5285C6.968 19.9611 6.35811 19.2545 5.90344 18.4497C5.44876 17.6449 5.15835 16.7578 5.04903 15.8399C4.93971 14.922 5.01366 13.9915 5.26658 13.1024C5.51951 12.2133 5.94639 11.3833 6.52247 10.6603C6.95989 10.0922 7.48756 9.59964 8.08447 9.20235C8.11032 9.18567 8.1351 9.1674 8.15869 9.14766C8.15869 9.14766 8.45538 8.90218 8.46552 8.89656C9.89022 7.69152 10.9035 6.07207 11.3643 4.26387C12.4538 5.2711 13.1804 6.6099 13.431 8.07238C13.6817 9.53485 13.4425 11.0392 12.7505 12.3518C12.6591 12.5269 12.6216 12.7252 12.6427 12.9216C12.6639 13.1181 12.7427 13.3039 12.8693 13.4555C12.9959 13.6072 13.1646 13.718 13.3541 13.7739C13.5436 13.8298 13.7454 13.8284 13.9341 13.7698C15.4659 13.2896 16.8138 12.3517 17.7964 11.0823C18.3869 11.9545 18.773 12.9489 18.9259 13.9911C19.0787 15.0334 18.9944 16.0967 18.6792 17.1018C18.364 18.1069 17.826 19.028 17.1054 19.7963C16.3847 20.5646 15.5 21.1604 14.5171 21.5393L14.5171 21.5392Z" fill="#6E86FF"/>
                                </svg>
                            </DataLeft>
                            <div>
                                <P>Founded</P>
                                <b>July 31, 2011</b>
                            </div>
                        </DataLine>

                        <DataLine>
                            <DataLeft>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 5.5C11.4696 5.5 10.9609 5.71071 10.5858 6.08579C10.2107 6.46086 10 6.96957 10 7.5C10 8.03043 10.2107 8.53914 10.5858 8.91421C10.9609 9.28929 11.4696 9.5 12 9.5C12.5304 9.5 13.0391 9.28929 13.4142 8.91421C13.7893 8.53914 14 8.03043 14 7.5C14 6.96957 13.7893 6.46086 13.4142 6.08579C13.0391 5.71071 12.5304 5.5 12 5.5ZM9.17157 4.67157C9.92172 3.92143 10.9391 3.5 12 3.5C13.0609 3.5 14.0783 3.92143 14.8284 4.67157C15.5786 5.42172 16 6.43913 16 7.5C16 8.56087 15.5786 9.57828 14.8284 10.3284C14.0783 11.0786 13.0609 11.5 12 11.5C10.9391 11.5 9.92172 11.0786 9.17157 10.3284C8.42143 9.57828 8 8.56087 8 7.5C8 6.43913 8.42143 5.42172 9.17157 4.67157ZM5 9.5C4.73478 9.5 4.48043 9.60536 4.29289 9.79289C4.10536 9.98043 4 10.2348 4 10.5C4 10.7652 4.10536 11.0196 4.29289 11.2071C4.48043 11.3946 4.73478 11.5 5 11.5C5.26522 11.5 5.51957 11.3946 5.70711 11.2071C5.89464 11.0196 6 10.7652 6 10.5C6 10.2348 5.89464 9.98043 5.70711 9.79289C5.51957 9.60536 5.26522 9.5 5 9.5ZM2.87868 8.37868C3.44129 7.81607 4.20435 7.5 5 7.5C5.79565 7.5 6.55871 7.81607 7.12132 8.37868C7.68393 8.94129 8 9.70435 8 10.5C8 11.2956 7.68393 12.0587 7.12132 12.6213C6.55871 13.1839 5.79565 13.5 5 13.5C4.20435 13.5 3.44129 13.1839 2.87868 12.6213C2.31607 12.0587 2 11.2956 2 10.5C2 9.70435 2.31607 8.94129 2.87868 8.37868ZM19 9.5C18.7348 9.5 18.4804 9.60536 18.2929 9.79289C18.1054 9.98043 18 10.2348 18 10.5C18 10.7652 18.1054 11.0196 18.2929 11.2071C18.4804 11.3946 18.7348 11.5 19 11.5C19.2652 11.5 19.5196 11.3946 19.7071 11.2071C19.8946 11.0196 20 10.7652 20 10.5C20 10.2348 19.8946 9.98043 19.7071 9.79289C19.5196 9.60536 19.2652 9.5 19 9.5ZM16.8787 8.37868C17.4413 7.81607 18.2043 7.5 19 7.5C19.7957 7.5 20.5587 7.81607 21.1213 8.37868C21.6839 8.94129 22 9.70435 22 10.5C22 11.2957 21.6839 12.0587 21.1213 12.6213C20.5587 13.1839 19.7957 13.5 19 13.5C18.2043 13.5 17.4413 13.1839 16.8787 12.6213C16.3161 12.0587 16 11.2957 16 10.5C16 9.70435 16.3161 8.94129 16.8787 8.37868ZM12 14.4993C11.2003 14.4993 10.4189 14.7389 9.75658 15.1872C9.13228 15.6098 8.64084 16.1996 8.33765 16.8878L8.09655 19.5H15.9034L15.6623 16.8878C15.3592 16.1996 14.8677 15.6098 14.2434 15.1872C13.5811 14.7389 12.7997 14.4993 12 14.4993ZM18 19.5H21V18.5001C21 18.5 21 18.5001 21 18.5001C21 18.0845 20.8704 17.6791 20.6294 17.3405C20.3884 17.0019 20.0479 16.7467 19.6552 16.6106C19.2625 16.4744 18.8371 16.464 18.4382 16.5808C18.2014 16.6501 17.981 16.7621 17.7871 16.91C17.9262 17.4175 18 17.951 18 18.5V19.5ZM16.9298 15.0776C16.51 14.4732 15.9804 13.9479 15.3646 13.531C14.3713 12.8587 13.1994 12.4993 12 12.4993C10.8006 12.4993 9.62867 12.8587 8.63543 13.531C8.01963 13.9479 7.49002 14.4732 7.07024 15.0776C6.77575 14.8995 6.45782 14.7591 6.12365 14.6613C5.32584 14.4278 4.47509 14.4486 3.68967 14.7209C2.90425 14.9932 2.22318 15.5035 1.74115 16.1808C1.25911 16.858 1.00006 17.6686 1 18.4999V20.5C1 21.0523 1.44772 21.5 2 21.5H22C22.5523 21.5 23 21.0523 23 20.5V18.5C22.9999 17.6687 22.7409 16.858 22.2589 16.1808C21.7768 15.5035 21.0958 14.9932 20.3103 14.7209C19.5249 14.4486 18.6742 14.4278 17.8763 14.6613C17.5422 14.7591 17.2242 14.8995 16.9298 15.0776ZM6.21295 16.91C6.01904 16.7621 5.79859 16.6501 5.56183 16.5808C5.16292 16.464 4.73754 16.4744 4.34483 16.6106C3.95212 16.7467 3.61159 17.0019 3.37057 17.3405C3.12957 17.6791 3.00005 18.0844 3 18.5C3 18.5 3 18.5 3 18.5V19.5H6V18.5C6 17.951 6.07383 17.4175 6.21295 16.91Z" fill="#6E86FF"/>
                                </svg>
                            </DataLeft>
                            <div>
                                <P>Employees</P>
                                <b>4000+</b>
                            </div>
                        </DataLine>

                        <DataLine>
                            <DataLeft>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                    <g clip-path="url(#clip0_315_2937)">
                                        <path d="M3 21.5H21" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M5 21.5V7.5L13 3.5V21.5" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M19 21.5V11.5L13 7.5" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9 9.5V9.51" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9 12.5V12.51" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9 15.5V15.51" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M9 18.5V18.51" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_315_2937">
                                        <rect width="24" height="24" fill="white" transform="translate(0 0.5)"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </DataLeft>
                            <div>
                                <P>Industry</P>
                                <b>Social & Non-Profit</b>
                            </div>
                        </DataLine>
                    </DataDiv>
                </CompanyData_Right>
            </CompanyData>

            <Wrapper2>
                <div>
                    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                        <Title>Company Profile</Title>
                        <EditButton><img src={edit} alt="" /></EditButton>
                    </div>
                    <P className='long'>URconnecion is a software platform for starting and running internet businesses. Millions of businesses rely on Stripe’s software tools to accept payments, expand globally, and manage their businesses online. Stripe has been at the forefront of expanding internet commerce, powering new business models, and supporting the latest platforms, from marketplaces to mobile commerce sites. We believe that growing the GDP of the internet is a problem rooted in code and design, not finance. Stripe is built for developers, makers, and creators. We work on solving the hard technical problems necessary to build global economic infrastructure—from designing highly reliable systems to developing advanced machine learning algorithms to prevent fraud.</P>
                </div>
                
                <Line/>

                <div>
                    <SpaceBetween>
                        <Title style={{marginBottom: "21.5px"}}>Contact</Title>
                        <ButtonWrapper>
                            <EditButton><img src={plus} alt="" /></EditButton>
                            <EditButton><img src={edit} alt="" /></EditButton>
                        </ButtonWrapper>
                    </SpaceBetween>
                    <ContactWrapper>
                        <ContactBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M22 5.80021C21.2483 6.1263 20.4534 6.34187 19.64 6.44021C20.4982 5.92753 21.1413 5.12099 21.45 4.17021C20.6436 4.65027 19.7608 4.98851 18.84 5.17021C18.2245 4.50278 17.405 4.05851 16.5098 3.90706C15.6147 3.75562 14.6945 3.90557 13.8938 4.3334C13.093 4.76123 12.4569 5.44274 12.0852 6.27105C11.7135 7.09935 11.6273 8.0276 11.84 8.91021C10.2094 8.82774 8.61444 8.40316 7.15865 7.66407C5.70287 6.92498 4.41885 5.8879 3.39 4.62021C3.02914 5.25038 2.83952 5.96403 2.84 6.69021C2.83872 7.36459 3.00422 8.02883 3.32176 8.62377C3.63929 9.21872 4.09902 9.72592 4.66 10.1002C4.00798 10.0825 3.36989 9.90751 2.8 9.59021V9.64021C2.80489 10.5851 3.13599 11.4993 3.73731 12.2282C4.33864 12.957 5.17326 13.4559 6.1 13.6402C5.74326 13.7488 5.37287 13.806 5 13.8102C4.74189 13.8072 4.48442 13.7838 4.23 13.7402C4.49391 14.553 5.00462 15.2634 5.69107 15.7724C6.37753 16.2814 7.20558 16.5638 8.06 16.5802C6.6172 17.7155 4.83588 18.3351 3 18.3402C2.66574 18.3413 2.33174 18.3213 2 18.2802C3.87443 19.4905 6.05881 20.1329 8.29 20.1302C9.82969 20.1462 11.3571 19.8552 12.7831 19.2743C14.2091 18.6934 15.505 17.8341 16.5952 16.7467C17.6854 15.6593 18.548 14.3656 19.1326 12.9411C19.7172 11.5166 20.012 9.98994 20 8.45021C20 8.28021 20 8.10021 20 7.92021C20.7847 7.33502 21.4615 6.61763 22 5.80021Z" fill="#6E86FF"/>
                            </svg>
                            <p>twitter.com/Nomad</p>
                        </ContactBox>
                        <ContactBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M15.1199 5.32003H16.9999V2.14003C16.0896 2.04538 15.175 1.99865 14.2599 2.00003C11.5399 2.00003 9.67986 3.66003 9.67986 6.70003V9.32003H6.60986V12.88H9.67986V22H13.3599V12.88H16.4199L16.8799 9.32003H13.3599V7.05003C13.3599 6.00003 13.6399 5.32003 15.1199 5.32003Z" fill="#6E86FF"/>
                            </svg>
                            <p>facebook.com/NomadHQ</p>
                        </ContactBox>
                        <ContactBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M20.4701 2.00014H3.53006C3.33964 1.9975 3.15056 2.03239 2.97362 2.10282C2.79669 2.17326 2.63536 2.27786 2.49886 2.41065C2.36235 2.54344 2.25334 2.70182 2.17805 2.87675C2.10276 3.05167 2.06267 3.23972 2.06006 3.43014V20.5701C2.06267 20.7606 2.10276 20.9486 2.17805 21.1235C2.25334 21.2985 2.36235 21.4568 2.49886 21.5896C2.63536 21.7224 2.79669 21.827 2.97362 21.8975C3.15056 21.9679 3.33964 22.0028 3.53006 22.0001H20.4701C20.6605 22.0028 20.8496 21.9679 21.0265 21.8975C21.2034 21.827 21.3648 21.7224 21.5013 21.5896C21.6378 21.4568 21.7468 21.2985 21.8221 21.1235C21.8974 20.9486 21.9375 20.7606 21.9401 20.5701V3.43014C21.9375 3.23972 21.8974 3.05167 21.8221 2.87675C21.7468 2.70182 21.6378 2.54344 21.5013 2.41065C21.3648 2.27786 21.2034 2.17326 21.0265 2.10282C20.8496 2.03239 20.6605 1.9975 20.4701 2.00014ZM8.09006 18.7401H5.09006V9.74014H8.09006V18.7401ZM6.59006 8.48014C6.17632 8.48014 5.77953 8.31578 5.48697 8.02323C5.19442 7.73067 5.03006 7.33388 5.03006 6.92014C5.03006 6.5064 5.19442 6.10961 5.48697 5.81705C5.77953 5.5245 6.17632 5.36014 6.59006 5.36014C6.80975 5.33522 7.03224 5.35699 7.24293 5.42402C7.45363 5.49105 7.6478 5.60183 7.81272 5.7491C7.97763 5.89637 8.10958 6.07682 8.19993 6.27862C8.29028 6.48043 8.33698 6.69904 8.33698 6.92014C8.33698 7.14124 8.29028 7.35985 8.19993 7.56166C8.10958 7.76346 7.97763 7.94391 7.81272 8.09118C7.6478 8.23845 7.45363 8.34923 7.24293 8.41626C7.03224 8.48329 6.80975 8.50505 6.59006 8.48014ZM18.9101 18.7401H15.9101V13.9101C15.9101 12.7001 15.4801 11.9101 14.3901 11.9101C14.0527 11.9126 13.7242 12.0184 13.4489 12.2133C13.1735 12.4082 12.9645 12.6828 12.8501 13.0001C12.7718 13.2352 12.7379 13.4827 12.7501 13.7301V18.7301H9.75006C9.75006 18.7301 9.75006 10.5501 9.75006 9.73014H12.7501V11.0001C13.0226 10.5272 13.419 10.1377 13.8965 9.87334C14.374 9.60902 14.9146 9.47999 15.4601 9.50014C17.4601 9.50014 18.9101 10.7901 18.9101 13.5601V18.7401Z" fill="#6E86FF"/>
                            </svg>
                            <p>linkedin.com/company/nomad</p>
                        </ContactBox>
                        <ContactBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <g clip-path="url(#clip0_315_2992)">
                                    <path d="M19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5Z" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M3 7L12 13L21 7" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_315_2992">
                                    <rect width="24" height="24" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <p>nomad@gmail.com</p>
                        </ContactBox>
                    </ContactWrapper>
                </div>

                <Line/>

                <div>
                    <SpaceBetween>
                        <Title>Working at URconnection</Title>
                        <ButtonWrapper>
                            <EditButton><img src={plus} alt="" /></EditButton>
                            <EditButton><img src={edit} alt="" /></EditButton>
                        </ButtonWrapper>
                    </SpaceBetween>
                    <CompanyImgWrapper>
                        <img src={companyImg1} alt="" />
                        <CompanyImgWrapperRight>
                            <img src={companyImg2} alt="" />
                            <img src={companyImg3} alt="" />
                            <img src={companyImg4} alt="" />
                        </CompanyImgWrapperRight>
                    </CompanyImgWrapper>
                </div>

                <Line/>

                <div>
                    <SpaceBetween>
                        <Title>Benefit</Title>
                        <ButtonWrapper>
                            <EditButton><img src={plus} alt="" /></EditButton>
                            <EditButton><img src={edit} alt="" /></EditButton>
                        </ButtonWrapper>
                    </SpaceBetween>

                    <BenefitWrapper>
                        <BenefitBox>
                            <img src={heartIcon} alt="" />
                            <b>Full Healthcare</b>
                            <P>We believe in thriving communities and that starts with our team being happy and healthy.</P>
                        </BenefitBox>
                        <BenefitBox>
                            <img src={vacationIcon} alt="" />
                            <b>Unlimited Vacation</b>
                            <P>We believe you should have a flexible schedule that makes space for family, wellness, and fun.</P>
                        </BenefitBox>
                        <BenefitBox>
                            <img src={skill} alt="" />
                            <b>Skill Development</b>
                            <P>We believe in always learning and leveling up our skills. Whether it's a conference or online course.</P>
                        </BenefitBox>
                        <BenefitBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
                                <g clip-path="url(#clip0_315_3072)">
                                    <path d="M22 28L30 40H42L24 8L6 40H18L26 28" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_315_3072">
                                    <rect width="48" height="48" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <b>Team Summits</b>
                            <P>Every 6 months we have a full team summit where we have fun, reflect, and plan for the upcoming quarter.</P>
                        </BenefitBox>
                        <BenefitBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="49" height="48" viewBox="0 0 49 48" fill="none">
                                <g clip-path="url(#clip0_315_3079)">
                                    <path d="M6.3335 28.0001C7.9935 29.2841 10.4875 30.0341 13.3335 30.0001C16.1795 30.0341 18.6735 29.2841 20.3335 28.0001C21.9935 26.7161 24.4875 25.9661 27.3335 26.0001C30.1795 25.9661 32.6735 26.7161 34.3335 28.0001" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M16.3331 6C15.7001 6.45434 15.1872 7.05594 14.8388 7.75285C14.4903 8.44975 14.3168 9.22101 14.3331 10C14.3168 10.779 14.4903 11.5502 14.8388 12.2472C15.1872 12.9441 15.7001 13.5457 16.3331 14" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M24.3331 6C23.7001 6.45434 23.1872 7.05594 22.8388 7.75285C22.4903 8.44975 22.3168 9.22101 22.3331 10C22.3168 10.779 22.4903 11.5502 22.8388 12.2472C23.1872 12.9441 23.7001 13.5457 24.3331 14" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M6.3335 20H34.3335V30C34.3335 33.1826 33.0692 36.2348 30.8188 38.4853C28.5683 40.7357 25.5161 42 22.3335 42H18.3335C15.1509 42 12.0987 40.7357 9.84822 38.4853C7.59778 36.2348 6.3335 33.1826 6.3335 30V20Z" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M33.8257 33.4519C34.7189 33.8619 35.6991 34.0463 36.6803 33.9887C37.6614 33.9312 38.6133 33.6335 39.4525 33.1218C40.2916 32.6102 40.9922 31.9003 41.4927 31.0544C41.9932 30.2086 42.2782 29.2527 42.3227 28.2709C42.3673 27.2891 42.17 26.3114 41.7481 25.4237C41.3263 24.5361 40.6928 23.7656 39.9035 23.1801C39.1141 22.5945 38.193 22.2119 37.2211 22.0657C36.2492 21.9196 35.2563 22.0144 34.3297 22.3419" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_315_3079">
                                    <rect width="48" height="48" fill="white" transform="translate(0.333496)"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <b>Remote Working</b>
                            <P>You know how you perform your best. Work from home, coffee shop or anywhere when you feel like it.</P>
                        </BenefitBox>
                        <BenefitBox>
                            <svg xmlns="http://www.w3.org/2000/svg" width="49" height="48" viewBox="0 0 49 48" fill="none">
                                <g clip-path="url(#clip0_315_3090)">
                                <path d="M42.6665 26C42.6665 18.26 35.9265 12 22.6665 12H6.6665" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M6.6665 30H38.6665C39.7274 30 40.7448 29.5786 41.4949 28.8284C42.2451 28.0783 42.6665 27.0609 42.6665 26" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M6.6665 12V22H41.6665" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M6.6665 20V28" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M16.6665 22V12" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M26.6665 22V13" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M6.6665 38H42.6665" stroke="#6E86FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_315_3090">
                                    <rect width="48" height="48" fill="white" transform="translate(0.666504)"/>
                                    </clipPath>
                                </defs>
                            </svg>
                            <b>Remote Working</b>
                            <P>You know how you perform your best. Work from home, coffee shop or anywhere when you feel like it.</P>
                        </BenefitBox>
                    </BenefitWrapper>
                </div>

                <Line/>

                <div>
                    <SpaceBetween>
                        <Title>Open Positions</Title>
                        <ShowAllJobs>
                            <p>Show all jobs</p>
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="15" viewBox="0 0 18 15" fill="none">
                                <path d="M16.75 7.72461L1.75 7.72461" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M10.7002 1.701L16.7502 7.725L10.7002 13.75" stroke="#6E86FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </ShowAllJobs>
                    </SpaceBetween>

                    <PositionWrapper>
                        <PositionItem>
                            <img src={positionImg} alt="" />
                            <Position_Right>
                                <Position_Title>Brand Designer</Position_Title>
                                <Position_Right_LineTwo>
                                    <p>Nomad</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="4" height="5" viewBox="0 0 4 5" fill="none">
                                        <circle cx="2" cy="2.5" r="2" fill="#7C8493"/>
                                    </svg>
                                    <p>Gangnam</p>
                                </Position_Right_LineTwo>
                                <PositionColorfulWrapper>
                                    <ColorfulItem style={{background: "#CFE4FF"}}>Full-Time</ColorfulItem>
                                    <VerticalLine/>
                                    <ColorfulItem style={{background: "#E3D3FB"}}>Marketing</ColorfulItem>
                                    <ColorfulItem style={{background: "#C4DFDD"}}>Design</ColorfulItem>
                                </PositionColorfulWrapper>
                            </Position_Right>
                        </PositionItem>
                    </PositionWrapper>
                </div>
            </Wrapper2>
        </Wrapper>
    </Container>
  )
}

export default CompanyProfile
