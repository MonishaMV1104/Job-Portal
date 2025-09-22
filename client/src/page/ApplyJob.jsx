import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/Appcontext";

import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import { assets, jobsData } from "../assets/assets";

const Applyjob = () => {
  const { id } = useParams(); // Extract job id from URL params

  const [jobData, setJobData] = useState(null); // Initialize state for job data

  const { jobs } = useContext(AppContext); // Get jobs from context

  const fetchJob = async () => {
    const data = jobs.filter((job) => job._id === id); // Filter jobs based on id
    if (data.length !== 0) { // Fixed the typo here: changed ! == to !==
      setJobData(data[0]);
      console.log(data[0]); // Optional: Log the fetched job data
    }
  };

  useEffect(() => {
    if(jobs.length > 0){
      fetchJob()
    }
  }, [id, jobs]); // Dependency array includes both id and jobs

  return jobData ? (
    <>
     <Navbar/>
     <div>
        <div>
          <div>
            <div>
              <img src={assets.company_icon} alt="" />
              <div>
                <h1>{jobData.title}</h1>
                <div>
                 
                </div>
              </div>
            </div>
          </div>
        </div>
     </div>
    </>
  ):(
   <Loading/>
  )
};

export default Applyjob;
