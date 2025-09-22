import "./App.css";
import { useState } from "react";

function App() {
  const [listItems, setListItems] = useState([
    {
      id: 1,
      name: "make breakfast",
    },
    {
      id: 2,
      name: "go to office",
    },
    {
      id: 3,
      name: "do work",
    },
  ]);

  const [editItemIndex, setEditItemIndex] = useState(null);
  const [editItemName, setEditItemName] = useState(null);

  function handleEdit(value) {
    setEditItemIndex(value);
    //clearing previous stored editItemName
    setEditItemName(null);
  }

  function handleCancelEdit() {
    setEditItemIndex(null);
  }

  function handleSaveEdit(value) {
    //putting new name for selected index
    listItems[value].name = editItemName;
    //setting new array after editing name
    setListItems(listItems);
    //clearing edit item index
    setEditItemIndex(null);
  }

  function handleDelete(value) {
    console.log("delete clicked", value);
    const filteredListItems = listItems.filter((item, index) => {
      return index !== value;
    });
    setListItems(filteredListItems);
  }

  function handleAddNew() {
    console.log("add new clicked");
    const newListItems = [...listItems, { id: 100, name: "" }];
    console.log(newListItems);
    setListItems(newListItems);
    //last added item will have empty name so showing edit input for last added item
    setEditItemIndex(newListItems.length - 1);
  }
  return (
    <>
      <h1>TODO LIST</h1>
      <h1>{editItemIndex}</h1>

      <ul>
        {listItems.map((item, index) => (
          <div key={index} className="row d-flex">
            <div className="d-flex">
              <input type="checkbox" />
              {index}

              {index !== editItemIndex ? (
                <p>{item.name}</p>
              ) : (
                <input
                  type="text"
                  value={editItemName === null ? item.name : editItemName}
                  onChange={(event) => {
                    setEditItemName(event.target.value);
                  }}
                />
              )}
            </div>

            {index !== editItemIndex ? (
              <p
                onClick={() => {
                  handleEdit(index);
                }}
              >
                edit
              </p>
            ) : (
              <>
                <p
                  onClick={() => {
                    handleSaveEdit(index);
                  }}
                >
                  save
                </p>
                <p onClick={handleCancelEdit}>cancel</p>
              </>
            )}

            <p
              onClick={() => {
                handleDelete(index);
              }}
            >
              delete
            </p>
          </div>
        ))}
      </ul>

      <button style={{ marginLeft: "40px" }} onClick={handleAddNew}>
        add new
      </button>
    </>
  );
}

export default App;
