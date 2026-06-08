type Props = {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  label: string;
  onPageChange: (page: number) => void;
};

export const Pagination = ({ currentPage, pageSize, totalItems, label, onPageChange }: Props) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const displayPage = Math.min(currentPage, totalPages);
  const startItem = (displayPage - 1) * pageSize + 1;
  const endItem = Math.min(displayPage * pageSize, totalItems);

  if (totalItems === 0 || totalPages === 1) {
    return null;
  }

  return (
    <nav className="pagination" aria-label={`${label} pagination`}>
      <p>
        Showing {startItem}-{endItem} of {totalItems}
      </p>
      <div>
        <button
          className="button secondary"
          type="button"
          disabled={displayPage === 1}
          onClick={() => onPageChange(displayPage - 1)}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            className={page === displayPage ? "page-button active" : "page-button"}
            type="button"
            key={page}
            aria-current={page === displayPage ? "page" : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="button secondary"
          type="button"
          disabled={displayPage === totalPages}
          onClick={() => onPageChange(displayPage + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
};
