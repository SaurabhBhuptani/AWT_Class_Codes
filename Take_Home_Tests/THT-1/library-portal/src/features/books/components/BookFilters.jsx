import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import {
  BOOK_AVAILABILITY_OPTIONS,
  BOOK_CATEGORIES,
  BOOK_SORT_OPTIONS,
} from "../../../utils/constants";

export default function BookFilters({ filters, onChange }) {
  return (
    <div className="section-card section-inner">
      <div className="filter-grid">
        <Input
          label="Search"
          placeholder="Title, author, ISBN..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />

        <Select
          label="Category"
          options={["All", ...BOOK_CATEGORIES]}
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
        />

        <Select
          label="Availability"
          options={BOOK_AVAILABILITY_OPTIONS}
          value={filters.availability}
          onChange={(e) => onChange({ availability: e.target.value })}
        />

        <Select
          label="Sort By"
          options={BOOK_SORT_OPTIONS}
          value={filters.sortBy}
          onChange={(e) => onChange({ sortBy: e.target.value })}
        />

        <Select
          label="Order"
          options={["desc", "asc"]}
          value={filters.order}
          onChange={(e) => onChange({ order: e.target.value })}
        />
      </div>
    </div>
  );
}
