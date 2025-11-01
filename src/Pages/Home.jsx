import React, { useEffect, useState } from "react";
import { deleteData, getData, patchData, postData } from "../services/AllApi";
import "./Home.css"

const Home = () => {
  const [addTaskModal, settrAddTaskModal] = useState(false);
  const [EditTaskModal, setteEdiTaskModal] = useState(false);
  const [receivedData, settrReceivedData] = useState([]);
  const [nameContact, setNAme] = useState("");
  const [emailContact, setEmail] = useState("");
  const [phnContact, setPhn] = useState("");
  const [searchTerm, settrSearchData] = useState("");

  const [editdatasContact, setEditContacts] = useState({});

  useEffect(() => {
    displayData();
  }, []);

  const displayAddtaskmodal = () => {
    settrAddTaskModal(true);
  };
  const hideAddTaskModal = () => {
    settrAddTaskModal(false);
  };

  const editShowModal = () => {
    setteEdiTaskModal(true);
  };
  const hideShowModal = () => {
    setteEdiTaskModal(false);
  };

  const displayData = async () => {
    let displayData = await getData();
    settrReceivedData(displayData.data);
    console.log(displayData.data);
  };

  const addContactFn = async () => {
    let reqObj = {
      name: nameContact,
      mail: emailContact,
      phnNo: phnContact,
    };

    let sendData = await postData(reqObj);
    console.log(sendData);
    displayData();
    hideAddTaskModal()
  };

  const deleteContact = async (id) => {
    let deleteCon = await deleteData(id);
    console.log(deleteCon);
    displayData();
  };

  const editContact = async (dats3) => {
    editShowModal();
    setEditContacts(dats3);
  };

  const edittingContact = async () => {
    let editSndData = {
      name: editdatasContact.name,
      mail: editdatasContact.mail,
      phnNo: editdatasContact.phnNo,
    };
    let editData = await patchData(editdatasContact.id, editSndData);
    console.log(editData);
    hideShowModal();
    displayData();
  };

  const searchDatas = receivedData.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phnNo.toString().toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="navbarparent">
        <button className="addContactbtn" onClick={displayAddtaskmodal}>
          ADD CONTACT
        </button>

        <div className="searchContainer">
          <input
            type="text"
            placeholder="Search by name or phoneNo"
            className="searcdatsWrite"
            value={searchTerm}
            onChange={(e) => settrSearchData(e.target.value)}
          />
        </div>
      </div>

      <div className="sidplayEachCont">
        <table className="tablecontact">
          <thead>
            <tr className="tableHeadingRow">
              <th>SL.No</th>
              <th>Name</th>
              <th>Mail</th>
              <th>Phone No</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {searchDatas.map((eachContact, index) => (
              <tr className="eachContactRow" key={eachContact.id}>
                <td>{index + 1}</td>
                <td>{eachContact.name}</td>
                <td>{eachContact.mail}</td>
                <td>{eachContact.phnNo}</td>
                <td>
                  <div className="eachContactBtnParent">
                    <button
                      className="deketebtn"
                      onClick={() => deleteContact(eachContact.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="editbtn"
                      onClick={() => editContact(eachContact)}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {EditTaskModal == true ? (
          <div className="editTaskParent">
            <div>
              <input
                value={editdatasContact.name}
                placeholder="Edit Name"
                onChange={(e) =>
                  setEditContacts({ ...editdatasContact, name: e.target.value })
                }
                className="inputtaks"
                type="text"
              />
              <input
                value={editdatasContact.mail}
                placeholder="Edit E-mail"
                onChange={(e) =>
                  setEditContacts({ ...editdatasContact, mail: e.target.value })
                }
                className="inputtaks"
                type="email"
              />
              <input
                value={editdatasContact.phnNo}
                placeholder="Edit Phone No"
                onChange={(e) =>
                  setEditContacts({
                    ...editdatasContact,
                    phnNo: e.target.value,
                  })
                }
                className="inputtaks"
                type="number"
              />
            </div>
            <div>
              <button className="editBtn" onClick={edittingContact}>
                EDIT
              </button>
              <button className="closebtn" onClick={hideShowModal}>
                CLOSE
              </button>
            </div>
          </div>
        ) : (
          ""
        )}

        {addTaskModal == true ? (
          <div className="addtaskparent">
            <div className="aDDparent2nd">
              <input
                placeholder="Enter Name"
                onChange={(e) => setNAme(e.target.value)}
                className="inputtaks"
                type="text"
              />
              <input
                placeholder="Enter E-mail"
                onChange={(e) => setEmail(e.target.value)}
                className="inputtaks"
                type="email"
              />
              <input
                placeholder="Enter Phone No"
                onChange={(e) => setPhn(e.target.value)}
                className="inputtaks"
                type="number"
              />
            </div>
            <div>
              <button className="addbtn2contacr" onClick={addContactFn}>
                ADD CONTACT
              </button>
              <button className="closebtn" onClick={hideAddTaskModal}>
                Close
              </button>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default Home;
