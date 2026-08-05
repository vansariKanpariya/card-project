import Card from './components/card'

const App = () => {
  const jobOpenings = [
  {
    id: 1,
    logo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Mumbai, India",
  },
  {
    id: 2,
    logo: "https://strickerconsulting.co/wp-content/uploads/2023/11/metalogo.jpeg",
    company: "Meta",
    datePosted: "5 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$64/hr",
    location: "Bengaluru, India",
  },
  {
    id: 3,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGARB4PRYKkemGJgn2lUROMMlKLDLTxSgd0SDZ_b_hF-zr5EwsH-I0GcPi&s=10",
    company: "Amazon",
    datePosted: "1 week ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Hyderabad, India",
  },
  {
    id: 4,
    logo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Bengaluru, India",
  },
  {
    id: 5,
    logo: "https://1000logos.net/wp-content/uploads/2017/05/Netflix-Logo-2006.png",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Mumbai, India",
  },
  {
    id: 6,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQADZnlWkXz8QVaqNfwro6o_YXhhbHYHGJmlCCb_TIciQ&s",
    company: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hr",
    location: "Hyderabad, India",
  },
  {
    id: 7,
    logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/21/Nvidia_logo.svg/3840px-Nvidia_logo.svg.png",
    company: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$92/hr",
    location: "Pune, India",
  },
  {
    id: 8,
    logo: "https://logos-world.net/wp-content/uploads/2020/06/Adobe-Logo-1993-2014.png",
    company: "Adobe",
    datePosted: "3 weeks ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$49/hr",
    location: "Noida, India",
  },
  {
    id: 9,
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/94/Logo_oracle.jpg",
    company: "Oracle",
    datePosted: "6 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Bengaluru, India",
  },
  {
    id: 10,
    logo: "https://images.seeklogo.com/logo-png/25/1/salesforce-logo-png_seeklogo-256541.png",
    company: "Salesforce",
    datePosted: "5 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$74/hr",
    location: "Hyderabad, India",
  },
];



  return (
    <div className="parent">

     {jobOpenings.map(function(elem,idx){

      return <div key={idx}>
        <Card com={elem.company} post={elem.post} date={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} logo ={elem.logo}/>
        </div>
     })}
    </div>
  )
}

export default App
