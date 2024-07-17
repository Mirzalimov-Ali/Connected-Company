import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';

export default function JobStatisticsChart() {
  return (
    <BarChart
      series={[
        { data: [8, 10, 3, 15, 4, 3, 7], stack: 'A', label: 'Job View' },
        { data: [8, 2, 9, 3, 10, 4, 1], stack: 'A', label: 'Job Applied' },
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
  );
}
