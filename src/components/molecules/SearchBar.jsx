import { useState } from "react"
import Input from "@/components/atoms/Input"
import ApperIcon from "@/components/ApperIcon"
import { cn } from "@/utils/cn"

const SearchBar = ({ 
  placeholder = "Search...", 
  onSearch, 
  className,
  value,
  onChange
}) => {
  const [localValue, setLocalValue] = useState(value || "")

  const handleSearch = (searchValue) => {
    if (onChange) {
      onChange(searchValue)
    } else {
      setLocalValue(searchValue)
    }
    if (onSearch) {
      onSearch(searchValue)
    }
  }

  const clearSearch = () => {
    handleSearch("")
  }

  const currentValue = value !== undefined ? value : localValue

  return (
    <div className={cn("relative", className)}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <ApperIcon name="Search" className="h-5 w-5 text-gray-400" />
      </div>
      <Input
        value={currentValue}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-10"
      />
      {currentValue && (
        <button
          onClick={clearSearch}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <ApperIcon name="X" className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

export default SearchBar