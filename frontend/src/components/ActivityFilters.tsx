import type { ActivityFilters as Filters } from "../types";
import { TextInput } from "./shared/TextInput";

type Props = {
  filters: Filters;
  categories: string[];
  areas: string[];
  onChange: (filters: Filters) => void;
};

export const ActivityFilters = ({
  filters,
  categories,
  areas,
  onChange,
}: Props) => (
  <form className="filters" onSubmit={(event) => event.preventDefault()}>
    <div className="search-filter">
      <TextInput
        label="Search"
        value={filters.q ?? ""}
        placeholder="Title, area, category, or tag..."
        onChange={(event) => onChange({ ...filters, q: event.target.value })}
      />
    </div>
    <label>
      Category
      <select
        value={filters.category ?? ""}
        onChange={(event) =>
          onChange({ ...filters, category: event.target.value })
        }
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
    <label>
      Area
      <select
        value={filters.area ?? ""}
        onChange={(event) => onChange({ ...filters, area: event.target.value })}
      >
        <option value="">All areas</option>
        {areas.map((area) => (
          <option key={area} value={area}>
            {area}
          </option>
        ))}
      </select>
    </label>
  </form>
);
