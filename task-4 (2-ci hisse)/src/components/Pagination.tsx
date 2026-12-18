interface PaginationProps {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
}
function Pagination({ currentPage, totalPages, setCurrentPage }: PaginationProps){
    return (
  <div className="pagination">
    <button onClick={() => setCurrentPage(1)}>
  First
</button>
  <button  onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
  Previous
</button>
<span>{currentPage} / {totalPages}</span>
   <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages}>
  Next
</button>
  </div>
);
}
export default Pagination;