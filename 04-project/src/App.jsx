// import React from "react";
import Card from "./components/Card";
import { Bookmark } from "lucide-react";

const jobs = [
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2yjN6eMz9_d8jJphdQV0QMyMNk1MRyuYX_kiX9FaCBg&s=10",
    brandName: "Google",
    timePeriod: "1 day ago",
    post: "HR Manager",
    job: "Software Developer",
    tag1: "Full Time",
    tag2: "Senior",
    rate: "$120/hr",
    location: "Bangalore",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZciLmZ88o0cLKtDAqEAvqA1fHAYVb2MXxcJl_VOLRqw&s=10",
    brandName: "Amazon",
    timePeriod: "2 days ago",
    post: "Senior Recruiter",
    job: "Frontend Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    rate: "$90/hr",
    location: "Hyderabad",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPZEN2r056LDjjb6IT5qShwFPl4uJy1-BAgP0hGMmiqQ&s=10",
    brandName: "Microsoft",
    timePeriod: "3 days ago",
    post: "Manager",
    job: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior",
    rate: "$110/hr",
    location: "Pune",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYwgbLPGIauG3Gjph_EERza0f_cxIB0K3hZCw9AKGeOA&s=10",
    brandName: "Adobe",
    timePeriod: "4 days ago",
    post: "Junior HR",
    job: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Fresher",
    rate: "$45/hr",
    location: "Mumbai",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX1O3gqn15Vso6HIQGsUc2NrhXTNQJVeBxWLwrWFJw-g&s=10",
    brandName: "Infosys",
    timePeriod: "5 days ago",
    post: "Senior Manager",
    job: "React Developer",
    tag1: "Full Time",
    tag2: "Experienced",
    rate: "$60/hr",
    location: "Chennai",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4qcJK11Ht-Pci7lf1UFqFh8-ssXecWJoIJiBc5psOZg&s=10",
    brandName: "TCS",
    timePeriod: "6 days ago",
    post: "HR Executive",
    job: "Java Developer",
    tag1: "Internship",
    tag2: "Fresher",
    rate: "$30/hr",
    location: "Delhi",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb97hAVSHEI4YllgX-I9Y_p-sdwhGcNzf72BbNFT9k7w&s=10",
    brandName: "Wipro",
    timePeriod: "7 days ago",
    post: "Team Lead",
    job: "Data Analyst",
    tag1: "Remote",
    tag2: "Junior",
    rate: "$40/hr",
    location: "Noida",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaUTicj66jdKXbYys34mSsUTZcdzHEmFd7cK5SbXvWag&s=10",
    brandName: "Flipkart",
    timePeriod: "8 days ago",
    post: "Senior HR",
    job: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior",
    rate: "$80/hr",
    location: "Gurgaon",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOzjFbmdHrz9RI3UdKk4pHspka9bvnXV-YCaN9Cmb5rA&s=10",
    brandName: "Zomato",
    timePeriod: "9 days ago",
    post: "Manager",
    job: "Node.js Developer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    rate: "$70/hr",
    location: "Kolkata",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4nAq0CDfZcId7Du6Vus30WgWhsGQJmQmr8VzoTEdR0w&s=10",
    brandName: "Swiggy",
    timePeriod: "10 days ago",
    post: "Recruiter",
    job: "Mobile App Developer",
    tag1: "Part Time",
    tag2: "Junior",
    rate: "$55/hr",
    location: "Ahmedabad",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd3-alkTrLgzVyS7JRGOBM6gnheYsYLFgUarQZuPwI6g&s=10",
    brandName: "Paytm",
    timePeriod: "11 days ago",
    post: "Senior Executive",
    job: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Experienced",
    rate: "$95/hr",
    location: "Jaipur",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG2Aj5nwXxB-V4klOsdQBaRgFmBSQkLUSCg3AVsdcDTw&s=10",
    brandName: "Razorpay",
    timePeriod: "12 days ago",
    post: "HR Manager",
    job: "Cloud Engineer",
    tag1: "Remote",
    tag2: "Senior",
    rate: "$105/hr",
    location: "Bangalore",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-hW3x80Fl08_-nw7qQxYRLfg8_dej2VwrQrRi5ievBw&s=10",
    brandName: "Accenture",
    timePeriod: "13 days ago",
    post: "Manager",
    job: "Python Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    rate: "$75/hr",
    location: "Pune",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYTMKylGGUqKb6qznwrqeWkjT1BTMchsvUeck7S4Eu7Q&s=10",
    brandName: "Cognizant",
    timePeriod: "14 days ago",
    post: "Junior Recruiter",
    job: "Machine Learning Engineer",
    tag1: "Internship",
    tag2: "Fresher",
    rate: "$35/hr",
    location: "Hyderabad",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlhxkUBoU-_5ubFHuvGWdDsXYWxGnsD44_q6jk0okN1g&s=10",
    brandName: "HCL",
    timePeriod: "15 days ago",
    post: "Senior Manager",
    job: "Cyber Security Analyst",
    tag1: "Hybrid",
    tag2: "Experienced",
    rate: "$85/hr",
    location: "Lucknow",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdojvnwMeegAB34ja_443ZSGTApBh1unghSijT7mb92w&s=10",
    brandName: "Tech Mahindra",
    timePeriod: "16 days ago",
    post: "HR Executive",
    job: "QA Engineer",
    tag1: "Part Time",
    tag2: "Junior",
    rate: "$50/hr",
    location: "Indore",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjlrCJU0H2faWd3uT4bsKoIYWXcs1jHS9b-Ir2kYXNog&s=10",
    brandName: "Ola",
    timePeriod: "17 days ago",
    post: "Lead Recruiter",
    job: "Full Stack Developer",
    tag1: "Remote",
    tag2: "Senior",
    rate: "$115/hr",
    location: "Bangalore",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUKjFWDizIcm5drqniSODQ5YgztVV0sfUKv6H9tgjyA&s=10",
    brandName: "Uber",
    timePeriod: "18 days ago",
    post: "Manager",
    job: "Data Scientist",
    tag1: "Full Time",
    tag2: "Experienced",
    rate: "$130/hr",
    location: "Mumbai",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQozjdJSl1ebT2ba4hYXL_gEWM1cCGMCk-JiXpCiP0Xw&s=10",
    brandName: "Airtel",
    timePeriod: "19 days ago",
    post: "Senior HR",
    job: "Network Engineer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    rate: "$65/hr",
    location: "Delhi",
  },
  {
    brandLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTsMoFrp1yWfv2FjqwIXNZuLBMEkFnXe9dgPkddnEvgA&s=10",
    brandName: "Jio",
    timePeriod: "20 days ago",
    post: "Recruitment Lead",
    job: "Software Engineer",
    tag1: "Full Time",
    tag2: "Fresher",
    rate: "$55/hr",
    location: "Chandigarh",
  },
];

const App = () => {
  return (
    <div className="parent">
      {jobs.map((val, idx) => {
        return (
          <div key={idx}>
            <Card
              brandLogo={val.brandLogo}
              brandName={val.brandName}
              timePeriod={val.timePeriod}
              tag1={val.tag1}
              tag2={val.tag2}
              rate={val.rate}
              location={val.location}
              job = {val.job}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
