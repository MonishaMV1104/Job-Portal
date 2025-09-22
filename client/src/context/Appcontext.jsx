import { createContext, useEffect, useState } from "react";
import PropTypes from "prop-types"; 
import { jobsData } from "../assets/assets";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [searchFilter, setSearchFilter] = useState({
        title: '',
        location: ''
    });

    const [isSearched, setIsSearched] = useState(false);

    const [jobs, setJobs]= useState([])

    //Function to fetch jobs 
    const fetchJobs = async () =>{
        setJobs(jobsData)
    }

    useEffect(()=>{
        fetchJobs()
    },[])

    const value = {
        searchFilter, setSearchFilter,
        isSearched, setIsSearched,
        jobs,setJobs
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

// Define prop types for the component
AppContextProvider.propTypes = {
    children: PropTypes.node.isRequired  // This validates the 'children' prop
};
