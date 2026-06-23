// We export this so other files can import it!
export const dashboardData = {
  Overview: {
    stats: [
      { label: "Total Enrollment", value: "2,845", trend: "+12%", isPos: true, desc: "vs previous academic year" },
      { label: "Average Attendance", value: "94.2%", trend: "-0.8%", isPos: false, desc: "vs last month" },
      { label: "Students at Risk", value: "42", trend: "-15%", isPos: true, desc: "decreased since last term" } // Fewer students at risk is positive!
    ],
    chartTitle: "Enrollment Growth",
    chartDesc: "Multi-year student retention",
    chart: [
      { term: 'Fall 23', value: 2100 }, { term: 'Spring 24', value: 2050 }, 
      { term: 'Fall 24', value: 2300 }, { term: 'Spring 25', value: 2280 }, 
      { term: 'Fall 25', value: 2550 }, { term: 'Spring 26', value: 2500 },
      { term: 'Fall 26', value: 2845 }
    ],
    listTitle: "Early Intervention",
    alerts: [
      { id: '1', name: 'James Wilson', issue: 'Attendance < 80%', course: 'Algebra II', reqAction: true },
      { id: '2', name: 'Sophia Martinez', issue: 'Failed 3 assignments', course: 'Physics 101', reqAction: false },
    ]
  },
  Students: {
    stats: [
      { label: "Active Students", value: "2,800", trend: "+2%", isPos: true, desc: "vs last month" },
      { label: "Graduating Class", value: "650", trend: "+5%", isPos: true, desc: "vs previous year" },
      { label: "Honor Roll", value: "320", trend: "+10%", isPos: true, desc: "vs last term" }
    ],
    chartTitle: "GPA Distribution",
    chartDesc: "School-wide performance metrics",
    chart: [
      { term: '<2.0', value: 50 }, { term: '2.0-2.5', value: 150 }, 
      { term: '2.5-3.0', value: 400 }, { term: '3.0-3.5', value: 1200 }, 
      { term: '3.5-4.0', value: 1000 }
    ],
    listTitle: "Top Performers",
    alerts: [
      { id: '1', name: 'Emma Watson', issue: '4.0 GPA', course: 'Valedictorian Track', reqAction: false },
      { id: '2', name: 'Lucas Chen', issue: '3.9 GPA', course: 'National Merit Scholar', reqAction: false },
    ]
  }
};