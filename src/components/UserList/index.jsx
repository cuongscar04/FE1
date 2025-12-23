import React, { useEffect, useState } from "react";
import { Divider, List, ListItemText, ListItemButton } from "@mui/material";
import { Link } from "react-router-dom";
import "./styles.css";
import axios from "axios";

function UserList() {
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    axios
      .get("/api/user/list")
      .then((res) => {
        console.log(res);
        setUserList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <List>
        {userList.map((user, index) => (
          <div key={user._id}>
            <ListItemButton component={Link} to={`/users/${user._id}`}>
              <ListItemText
                primary={`${user.first_name} ${user.last_name}`}
                secondary={`${user.count_photo} photo`}
              />
            </ListItemButton>
            {index < userList.length - 1 && <Divider />}
          </div>
        ))}
      </List>
    </div>
  );
}

export default UserList;
