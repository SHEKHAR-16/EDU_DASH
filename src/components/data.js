export const dashboardData = {
  'Dashboard': {
    stats: [
      { title: "Total Students", value: "1,245", trend: "+12%" },
      { title: "Avg Attendance", value: "89%", trend: "-2%" },
      { title: "Active Courses", value: "34", trend: "+5%" }
    ],
    chartTitle: "Student Engagement",
    chartDesc: "Active participation across all courses over 6 months",
    chart: [
      { term: "Jan", value: 65 },
      { term: "Feb", value: 72 },
      { term: "Mar", value: 85 },
      { term: "Apr", value: 81 },
      { term: "May", value: 90 },
      { term: "Jun", value: 95 }
    ],
    listTitle: "Recent Alerts",
    alerts: [
      { 
        id: 1, 
        name: "Emma Thompson", 
        reqAction: true, 
        course: "Advanced Calculus", 
        issue: "Missed last 3 assignments" 
      },
      { 
        id: 2, 
        name: "Liam Chen", 
        reqAction: false, 
        course: "Physics 101", 
        issue: "Requested deadline extension" 
      }
    ]
  }
};