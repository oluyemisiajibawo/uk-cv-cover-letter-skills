# Example CV data for build_cv.js

A fictional example of the JSON that `scripts/build_cv.js` reads. Copy the block below into a file named `cv.json`, replace every value with the real candidate's facts, then run:

```
node scripts/build_cv.js cv.json Firstname_Lastname_CV_Role.docx
```

Optional keys: links, competencies, achievements, education, certifications, skills, publications, projects. Omit a key to leave that section out. `achievements` is shown only for its shape; leave it out for early-career CVs where it would repeat the experience bullets. Keys starting with "_" are ignored.

```json
{
  "name": "Jordan Ellis",
  "headline": "Data Analyst | Microsoft Certified: Power BI Data Analyst Associate (PL-300) | BSc Mathematics",
  "contact": "Manchester, UK | 07700 900123 | jordan.ellis@example.com",
  "links": [
    "https://www.linkedin.com/in/jordan-ellis-example"
  ],
  "summary": "PL-300 certified Data Analyst with 4+ years building Power BI dashboards, SQL and Python reporting automation and data quality checks in the regulated housing sector. Cut a monthly KPI report from 3 days to 4 hours through automation, and cleaned data for 18,000 homes ahead of a CRM migration. Turns data into clear reporting for non-technical managers and operational teams.",
  "competencies": [
    "SQL",
    "Power BI and DAX",
    "Data Modelling",
    "Data Quality Checks",
    "Reporting Automation",
    "Python (pandas)",
    "Stakeholder Engagement",
    "KPI Dashboards",
    "Data Cleansing and Migration",
    "Excel Reporting"
  ],
  "achievements": [
    "Automated the monthly KPI report with SQL and Python, cutting preparation time from 3 days to 4 hours each month."
  ],
  "experience": [
    {
      "title": "Data Analyst",
      "org": "Northbridge Housing Group",
      "location": "Manchester, UK",
      "dates": "March 2023 - Present",
      "bullets": [
        "Automated the monthly KPI report using SQL and Python, cutting preparation time from 3 days to 4 hours and freeing analyst time for deeper analysis.",
        "Built and maintain Power BI dashboards for repairs performance, used by 12 managers to monitor KPIs and target operational improvements.",
        "Cleaned and validated tenant data for 18,000 homes ahead of a CRM migration, resolving errors before go-live so the new system started from an accurate dataset.",
        "Carry out data quality checks on the housing management system, keeping the data behind repairs and KPI reporting reliable for managers.",
        "Work with housing officers on void property reporting, turning the data into regular reports for the teams managing empty homes."
      ]
    },
    {
      "title": "Reporting Assistant",
      "org": "Pennine Retail Ltd",
      "location": "Bolton, UK",
      "dates": "July 2021 - February 2023",
      "bullets": [
        "Produced weekly Excel sales reports covering 40 stores, giving regional managers a consistent view of store performance.",
        "Contributed to building a stock forecasting model for the retail business, supporting stock planning across the store estate.",
        "Answered ad hoc data requests from regional managers, turning their questions into clear, accurate figures for decisions."
      ]
    }
  ],
  "education": [
    "BSc Mathematics, University of Leeds - 2:1"
  ],
  "certifications": [
    "Microsoft Certified: Power BI Data Analyst Associate (PL-300) - Microsoft",
    "Google Data Analytics Professional Certificate - Google"
  ],
  "skills": {
    "Data and Reporting": "SQL, Power BI, DAX, Excel",
    "Programming": "Python (pandas), Git",
    "Platforms": "Azure Data Factory (basic)",
    "Methods": "Data modelling, data quality checks, report automation, KPI dashboards"
  }
}
```
