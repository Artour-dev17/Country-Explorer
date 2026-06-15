import {useState} from "react";

type onSearchProps = {
    onSearch: (searchTerm: string) => void;
}

function SearchForm({onSearch,}: onSearchProps){
    const [searchTerm, setSearchTerm] = useState("");

    const handleUserSearch = () =>{
        onSearch(searchTerm);
    }
    return (
    <div>
      <input
          type="text"
          value={searchTerm}
          onChange={(event)=>
              setSearchTerm(event.target.value)}
        placeholder="Enter country name"
      />

      <button
          onClick={handleUserSearch}
      >
      Search
      </button>
    </div>
    );
}

export default SearchForm;