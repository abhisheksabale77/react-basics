import './App.css'
import Card from './components/Card'


function App() {

  const jobOpenings = [
    {
      brandLogo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
      nameOfCompany: "Google",
      daysPosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      nameOfCompany: "Amazon",
      daysPosted: "7 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$55/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
      nameOfCompany: "Meta",
      daysPosted: "10 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      nameOfCompany: "Apple",
      daysPosted: "3 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      nameOfCompany: "Netflix",
      daysPosted: "12 days ago",
      post: "Platform Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      nameOfCompany: "Microsoft",
      daysPosted: "6 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/058/072/383/non_2x/flipkart-app-3d-icon-on-transparent-background-free-png.png",
      nameOfCompany: "Flipkart",
      daysPosted: "9 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$35/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://i.pinimg.com/1200x/aa/a2/45/aaa245759726ab04e968b9bff4981a52.jpg",
      nameOfCompany: "TCS",
      daysPosted: "15 days ago",
      post: "System Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$25/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
      nameOfCompany: "Infosys",
      daysPosted: "8 days ago",
      post: "Java Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$22/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
      nameOfCompany: "Oracle",
      daysPosted: "4 days ago",
      post: "Database Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$58/hr",
      location: "Bangalore, India"
    }
  ];



  return (
    <div className='parent'>
      {jobOpenings.map(function (elem) {
        return <Card company={elem.nameOfCompany} brandLogo={elem.brandLogo} daysPosted={elem.daysPosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
      })}
    </div>
  )
}

export default App