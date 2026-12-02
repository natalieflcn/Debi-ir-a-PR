import Dropdown from "./Dropdown";

function SortDropdown({ categories, onSort, initState }) {
  return (
    <Dropdown
      categories={categories}
      dropdownName="Sort"
      $dropdownVariation="blue"
      $width="20rem"
      onSelect={(category) => onSort(category.id)}
      initState={initState}
    ></Dropdown>
  );
}

export default SortDropdown;
