import { BarChart } from '@mui/x-charts';
import React from 'react'
import { Chart, ChartColorData, ChartData, ChartDataBox, ChartDataDiv, ChartDataLineOne, ChartDataLineTwo, ChartDataMiniDiv, ChartDate } from '../home/style';

function MonthChart() {
  return (
    <>
        <Chart>
            <div style={{display: "flex", flexDirection:"column", alignItems: "center"}}>
        <BarChart
        series={[
            { data: [12, 13, 9, 9, 8, 3, 7, 8, 4, 5, 8, 10], stack: 'A', label: 'Job View' },
            { data: [12, 3, 4, 4, 2, 4, 1, 3, 6, 13, 20, 17], stack: 'A', label: 'Job Applied' },
        ]}
        barLabel={(item, context) => {
            if ((item.value ?? 0) > 10) {
            return 'High';
            }
            return context.bar.height < 60 ? null : item.value?.toString();
        }}
        className='chart'
        width={428}
        height={264}
        />
                <ChartDate>
                <p style={{ fontSize: '14px' }}>FE</p>
                <p style={{ fontSize: '14px' }}>MR</p>
                <p style={{ fontSize: '14px' }}>AP</p>
                <p style={{ fontSize: '14px' }}>MY</p>
                <p style={{ fontSize: '14px' }}>JN</p>
                <p style={{ fontSize: '14px' }}>JL</p>
                <p style={{ fontSize: '14px' }}>AU</p>
                <p style={{ fontSize: '14px' }}>SE</p>
                <p style={{ fontSize: '14px' }}>OC</p>
                <p style={{ fontSize: '14px' }}>NV</p>
                <p style={{ fontSize: '14px' }}>DR</p>
                <p style={{ fontSize: '14px' }}>JA</p>
                </ChartDate>
            </div>
                
            <ChartColorData>
                <div>
                <span style={{background: "#E3D3FB"}}/>
                <p>Job View</p>
                </div>
                <div>
                <span style={{background: "#C4DFDD"}}/>
                <p>Job Applied</p>
                </div>
            </ChartColorData>
        </Chart>

        <ChartData>
            <ChartDataBox>
                <ChartDataLineOne>
                <b>Job Views</b>
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M18.2667 9.66716C16.5834 5.75882 13.4167 3.33382 10.0001 3.33382C6.58339 3.33382 3.41672 5.75882 1.73339 9.66716C1.6875 9.7723 1.66382 9.88578 1.66382 10.0005C1.66382 10.1152 1.6875 10.2287 1.73339 10.3338C3.41672 14.2422 6.58339 16.6672 10.0001 16.6672C13.4167 16.6672 16.5834 14.2422 18.2667 10.3338C18.3126 10.2287 18.3363 10.1152 18.3363 10.0005C18.3363 9.88578 18.3126 9.7723 18.2667 9.66716ZM10.0001 15.0005C7.35006 15.0005 4.85839 13.0922 3.41672 10.0005C4.85839 6.90882 7.35006 5.00049 10.0001 5.00049C12.6501 5.00049 15.1417 6.90882 16.5834 10.0005C15.1417 13.0922 12.6501 15.0005 10.0001 15.0005ZM10.0001 6.66716C9.34078 6.66716 8.69632 6.86265 8.14816 7.22893C7.59999 7.5952 7.17275 8.11579 6.92046 8.72488C6.66816 9.33397 6.60215 10.0042 6.73077 10.6508C6.85939 11.2974 7.17686 11.8913 7.64303 12.3575C8.10921 12.8237 8.70315 13.1412 9.34975 13.2698C9.99636 13.3984 10.6666 13.3324 11.2757 13.0801C11.8848 12.8278 12.4053 12.4006 12.7716 11.8524C13.1379 11.3042 13.3334 10.6598 13.3334 10.0005C13.3334 9.11644 12.9822 8.26859 12.3571 7.64347C11.732 7.01835 10.8841 6.66716 10.0001 6.66716ZM10.0001 11.6672C9.67042 11.6672 9.34819 11.5694 9.07411 11.3863C8.80002 11.2031 8.5864 10.9428 8.46026 10.6383C8.33411 10.3338 8.3011 9.99864 8.36541 9.67534C8.42972 9.35204 8.58846 9.05507 8.82154 8.82198C9.05463 8.58889 9.3516 8.43016 9.6749 8.36585C9.99821 8.30154 10.3333 8.33455 10.6379 8.46069C10.9424 8.58684 11.2027 8.80046 11.3858 9.07454C11.569 9.34862 11.6667 9.67086 11.6667 10.0005C11.6667 10.4425 11.4911 10.8664 11.1786 11.179C10.866 11.4916 10.4421 11.6672 10.0001 11.6672Z" fill="white"/></svg>
                </div>
                </ChartDataLineOne>
                <ChartDataLineTwo>
                <h1>4,514</h1>
                <ChartDataDiv>
                    <p>This Week </p>
                    <ChartDataMiniDiv>
                    <span>6.4%</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                        <g clip-path="url(#clip0_20_1079)">
                        <path d="M15 13.0005L10 8.00049L5 13.0005H15Z" fill="#6E86FF" stroke="#6E86FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_20_1079">
                            <rect width="20" height="20" fill="white" transform="translate(0 0.500488)"/>
                        </clipPath>
                        </defs>
                    </svg>
                    </ChartDataMiniDiv>
                </ChartDataDiv>
                </ChartDataLineTwo>
            </ChartDataBox>

            <ChartDataBox>
                <ChartDataLineOne>
                <b>Job Applied</b>
                <div style={{background: "#6E86FF"}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><g clip-path="url(#clip0_20_1084)"><path d="M7.49996 4.16715H5.83329C5.39127 4.16715 4.96734 4.34275 4.65478 4.65531C4.34222 4.96787 4.16663 5.39179 4.16663 5.83382V15.8338C4.16663 16.2758 4.34222 16.6998 4.65478 17.0123C4.96734 17.3249 5.39127 17.5005 5.83329 17.5005H14.1666C14.6087 17.5005 15.0326 17.3249 15.3451 17.0123C15.6577 16.6998 15.8333 16.2758 15.8333 15.8338V5.83382C15.8333 5.39179 15.6577 4.96787 15.3451 4.65531C15.0326 4.34275 14.6087 4.16715 14.1666 4.16715H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8333 2.50049H9.16667C8.24619 2.50049 7.5 3.24668 7.5 4.16716C7.5 5.08763 8.24619 5.83382 9.16667 5.83382H10.8333C11.7538 5.83382 12.5 5.08763 12.5 4.16716C12.5 3.24668 11.7538 2.50049 10.8333 2.50049Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 10.0005H7.50833" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8334 10.0005H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 13.3338H7.50833" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8334 13.3338H12.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_20_1084"><rect width="20" height="20" fill="white" transform="translate(0 0.000488281)"/></clipPath></defs></svg>
                </div>
                </ChartDataLineOne>
                <ChartDataLineTwo>
                <h1>748</h1>
                <ChartDataDiv>
                    <p>This Week </p>
                    <ChartDataMiniDiv>
                    <span style={{color: "#FF6550"}}>0.5%</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                        <g clip-path="url(#clip0_20_1091)">
                        <path d="M5 8.00049L10 13.0005L15 8.00049H5Z" fill="#FF6550" stroke="#FF6550" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_20_1091">
                            <rect width="20" height="20" fill="white" transform="matrix(-1 0 0 -1 20 20.5005)"/>
                        </clipPath>
                        </defs>
                    </svg>
                    </ChartDataMiniDiv>
                </ChartDataDiv>
                </ChartDataLineTwo>
            </ChartDataBox>
        </ChartData>
    </>
  )
}

export default MonthChart
