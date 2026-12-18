import { applications } from "../data/applications";
import SearchBar from "../components/SearchBar";
import { useState } from "react";
import StatusFilter from "../components/StatusFilter";
import Pagination from "../components/Pagination";
import ApplicationForm from "../components/ApplicationForm";
import { useSearchParams } from "react-router-dom";
function Dashboard() {
const[search,setSearch]=useState("");
const[searchParams, setSearchParams]=useSearchParams();
const status = searchParams.get("status") || "all";
const currentPage = Number(searchParams.get("page")) || 1;
const setStatus=(value:string)=>{
  setSearchParams((prev)=>{
    const params=new URLSearchParams(prev);
    params.set("status",value);
    params.set("page","1");
    return params;
  });
};
const setCurrentPage=(page:number)=>{
  setSearchParams((prev)=>{
    const params=new URLSearchParams(prev);
    params.set("page", String(page));
    return params;
  });
};


const itemsPerPage = 2;

const filteredApplications=applications.filter((application)=>{
    const matchesSearch= application.name.toLowerCase().includes(search.toLowerCase())
const matchesStatus =status === "all" || application.status === status;
  return matchesSearch && matchesStatus;
});
const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentItems = filteredApplications.slice(indexOfFirstItem,indexOfLastItem);
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Applications</h1>
          <p>Manage and track all applications.</p>
        </div>
        <span className="admin-label">Admin Panel</span>
      </header>
<ApplicationForm />
      <div className="dashboard_search">
     <SearchBar search={search} setSearch={(value) => {setSearch(value);setCurrentPage(1);}}/>
    <StatusFilter status={status}  setStatus={setStatus}/>  
      </div>

      <section className="dashboard-content">
        <div className="table-header">
          <h2>All Applications</h2>
          <span>{applications.length} Applications</span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
 {currentItems.map((application) => (
                <tr key={application.id}>
                  <td>{application.name}</td>
                  <td>{application.email}</td>
                  <td>{application.position}</td>
                  <td>
                    <span className={`status ${application.status}`}>
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Pagination currentPage={currentPage}  totalPages={totalPages} setCurrentPage={setCurrentPage}/>
    </div>
  );
}
export default Dashboard;
