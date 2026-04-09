import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'
import Button from './button'

export type PaginationProps = {
  page: number
  pages: number
  onChangePage: (page: number) => void
}

export default function Pagination({
  page,
  pages,
  onChangePage,
}: PaginationProps) {
  if (page > pages && pages > 0) {
    onChangePage(pages)
  }

  function firstPage() {
    onChangePage(1)
  }

  function previousPage() {
    onChangePage(page - 1)
  }

  function nextPage() {
    onChangePage(page + 1)
  }

  function lastPage() {
    onChangePage(pages)
  }

  if (pages < 2) {
    return null
  }

  return (
    <div className="flex self-center items-center mt-4 gap-4">
      {pages > 2 && (
        <Button
          onClick={firstPage}
          color="primary"
          corner="seconday"
          disabled={page - 1 < 1}
        >
          <ChevronsLeft />
        </Button>
      )}

      <Button
        onClick={previousPage}
        color="secondary"
        corner="seconday"
        disabled={page - 1 < 1}
      >
        <ChevronLeft />
      </Button>

      <div className="flex gap-2 text-sm select-none">
        {page} de {pages}
      </div>

      <Button
        onClick={nextPage}
        color="secondary"
        corner="seconday"
        disabled={page + 1 > pages}
      >
        <ChevronRight />
      </Button>

      {pages > 2 && (
        <Button
          onClick={lastPage}
          color="primary"
          corner="seconday"
          disabled={page + 1 > pages}
          className='rotate-180'
        >
          <ChevronsLeft />
        </Button>
      )}
    </div>
  )
}
