import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/Appcontext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
    const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

    const [showFilter, setShowFilter] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedLocations, setSelectedLocations] = useState([]);

    const [filteredJobs, setFilteredJobs] = useState(jobs);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    const handleLocationChange = (location) => {
        setSelectedLocations((prev) =>
            prev.includes(location)
                ? prev.filter((c) => c !== location)
                : [...prev, location]
        );
    };

    useEffect(() => {
        const matchesCategory = (job) =>
            selectedCategories.length === 0 || selectedCategories.includes(job.category);

        const matchesLocation = (job) =>
            selectedLocations.length === 0 || selectedLocations.includes(job.location);

        const matchesTitle = (job) =>
            searchFilter.title === "" || job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

        const matchesSearchLocation = (job) =>
            searchFilter.location === "" || job.location.toLowerCase().includes(searchFilter.location.toLowerCase());

        const newFilteredJobs = jobs
            .slice()
            .reverse()
            .filter(
                (job) =>
                    matchesCategory(job) &&
                    matchesLocation(job) &&
                    matchesTitle(job) &&
                    matchesSearchLocation(job)
            );
        setFilteredJobs(newFilteredJobs);
        setCurrentPage(1);
    }, [jobs, selectedCategories, selectedLocations, searchFilter]);

    return (
        <div className="container 2xl:px-20 mx-auto flex flex-col lg:flex-row max-lg:space-y-8 py-8">
            {/* Sidebar */}
            <div className="w-full lg:w-1/4 bg-white px-4">
                {/* Search Filter from Hero Component */}
                {isSearched && (searchFilter.title !== "" || searchFilter.location !== "") && (
                    <>
                        <h3 className="font-medium text-lg mb-4">Current Search</h3>
                        <div className="mb-4 text-gray-600">
                            {searchFilter.title && (
                                <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
                                    {searchFilter.title}
                                    {/* Clear the title field */}
                                    <img
                                        onClick={() => setSearchFilter((prev) => ({ ...prev, title: "" }))}
                                        className="cursor-pointer"
                                        src={assets.cross_icon}
                                        alt="clear title"
                                    />
                                </span>
                            )}
                            {searchFilter.location && (
                                <span className="ml-2 inline-flex items-center gap-2.5 bg-red-50 border border-red-300 px-4 py-1.5 rounded">
                                    {searchFilter.location}
                                    {/* Clear the location field */}
                                    <img
                                        onClick={() => setSearchFilter((prev) => ({ ...prev, location: "" }))}
                                        className="cursor-pointer"
                                        src={assets.cross_icon}
                                        alt="clear location"
                                    />
                                </span>
                            )}
                        </div>
                    </>
                )}

                <button onClick={() => setShowFilter((prev) => !prev)} className="px-6 py-1.5 rounded border border-gray-400 lg:hidden">
                    {showFilter ? "Close" : "Filters"}
                </button>

                {/* Category Filter */}
                <div className={showFilter ? "" : "max-lg:hidden"}>
                    <h4 className="font-medium text-lg mt-4">Search by Categories</h4>
                    <ul className="space-y-2">
                        {JobCategories.map((category) => (
                            <li key={category} className="flex items-center">
                                <input
                                    type="checkbox"
                                    onChange={() => handleCategoryChange(category)}
                                    checked={selectedCategories.includes(category)}
                                    className="mr-2"
                                />
                                <label htmlFor={category} className="text-gray-600">
                                    {category}
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Location Filter */}
                <div className={showFilter ? "" : "max-lg:hidden"}>
                    <h4 className="font-medium text-lg mt-4 py-4 pt-14">Search by Locations</h4>
                    <ul className="space-y-2">
                        {JobLocations.map((location) => (
                            <li key={location} className="flex items-center">
                                <input
                                    type="checkbox"
                                    onChange={() => handleLocationChange(location)}
                                    checked={selectedLocations.includes(location)}
                                    className="mr-2"
                                />
                                <label htmlFor={location} className="text-gray-600">
                                    {location}
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Job Listing */}
            <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">
                <h3 className="font-medium text-3xl py-2" id="job-list">Latest jobs</h3>
                <p className="mb-8">Get your desired job from top companies</p>
                <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredJobs.slice((currentPage - 1) * 6, currentPage * 6).map((job, index) => (
                        <JobCard key={index} job={job} />
                    ))}
                </div>

                {/* Pagination */}
                {filteredJobs.length > 0 && (
  <div className="flex items-center justify-center space-x-2 mt-10">
    {/* Left Arrow Button */}
    <button
      onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
      disabled={currentPage === 1} // Disable if already on the first page
      className="p-2 bg-gray-100 rounded-full"
    >
      <img src={assets.left_arrow_icon} alt="Previous" />
    </button>

    {/* Page Numbers */}
    {Array.from({ length: Math.ceil(filteredJobs.length / 6) }).map((_, pageIndex) => (
      <button
        key={pageIndex}
        onClick={() => setCurrentPage(pageIndex + 1)}
        className={`w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${
          currentPage === pageIndex + 1 ? 'bg-blue-100 text-blue-500' : "text-gray-500"
        }`}
      >
        {pageIndex + 1}
      </button>
    ))}

    {/* Right Arrow Button */}
    <button
      onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(filteredJobs.length / 6)))}
      disabled={currentPage === Math.ceil(filteredJobs.length / 6)} // Disable if on last page
      className="p-2 bg-gray-100 rounded-full"
    >
      <img src={assets.right_arrow_icon} alt="Next" />
    </button>
  </div>
)}

            </section>
        </div>
    );
};

export default JobListing;
