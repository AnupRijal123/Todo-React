import "./App.css";
import { useState } from "react";

function App() {
  const [listItems, setListItems] = useState([
    {
      id: 1,
      name: "make breakfast",
      isChecked: false,
    },
    {
      id: 2,
      name: "go to office",
      isChecked: false,
    },
    {
      id: 3,
      name: "do work",
      isChecked: false,
    },
  ]);
  console.log(listItems);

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
    setEditItemName(null);
    const newListItems = [
      ...listItems,
      { id: listItems.length + 1, name: "", isChecked: false },
    ];
    console.log(newListItems);
    setListItems(newListItems);
    //last added item will have empty name so showing edit input for last added item
    setEditItemIndex(newListItems.length - 1);
  }

  function handleClearList() {
    setListItems([]);
  }

  function handleItemCheck(value1, value2) {
    console.log(value1, value2);
    //changing isChecked value of original array
    listItems[value1].isChecked = value2;
    //now setting this new changed array
    setListItems([...listItems]);
  }

  return (
    <>
      <h1>TODO LIST</h1>

      {listItems.length !== 0 && (
        <button style={{ marginLeft: "40px" }} onClick={handleClearList}>
          clear list
        </button>
      )}

      <ul>
        {listItems.map((item, index) => (
          <div key={index} className="row d-flex">
            <div className="d-flex">
              <input
                type="checkbox"
                onChange={(event) => {
                  // console.log(event.target.checked);
                  handleItemCheck(index, event.target.checked);
                }}
              />

              {index !== editItemIndex ? (
                <p
                  className={
                    item.isChecked === true ? "green-text" : "black-text "
                  }
                >
                  {item.name}
                </p>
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
