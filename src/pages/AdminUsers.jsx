import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  MenuItem,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";

import AdminSidebar from "../components/AdminSidebar";


function AdminUsers() {

  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");


  // =========================
  // LOAD USERS
  // =========================

  useEffect(() => {

    const savedUsers =
      JSON.parse(
        localStorage.getItem("movieVerseUsers")
      ) || [];


    setUsers(savedUsers);

  }, []);



  // =========================
  // CHANGE USER ROLE
  // =========================

  const handleRoleChange = (id, newRole) => {

    const updatedUsers = users.map((user) => {

      if (user.id === id) {

        return {
          ...user,
          role: newRole,
        };

      }

      return user;

    });


    setUsers(updatedUsers);


    // Save to LocalStorage مباشرة
    localStorage.setItem(
      "movieVerseUsers",
      JSON.stringify(updatedUsers)
    );

  };



  // =========================
  // DELETE USER
  // =========================

  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );


    if (!confirmDelete) {

      return;

    }


    const updatedUsers =
      users.filter(
        (user) => user.id !== id
      );


    setUsers(updatedUsers);


    // Save to LocalStorage
    localStorage.setItem(
      "movieVerseUsers",
      JSON.stringify(updatedUsers)
    );

  };



  // =========================
  // SEARCH USERS
  // =========================

  const filteredUsers =
    users.filter((user) => {

      const searchText =
        search.toLowerCase();


      return (

        user.name
          ?.toLowerCase()
          .includes(searchText)

        ||

        user.email
          ?.toLowerCase()
          .includes(searchText)

      );

    });



  return (

    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >


      {/* Admin Sidebar */}

      <AdminSidebar />



      {/* Main Content */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          py: 4,
        }}
      >


        <Container maxWidth="xl">


          {/* ========================= */}
          {/* HEADER */}
          {/* ========================= */}

          <Box
            sx={{
              mb: 4,
            }}
          >

            <Typography
              variant="h3"
              fontWeight={800}
            >
              Users 👥
            </Typography>


            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Manage MovieVerse users and roles
            </Typography>


            <Typography
              color="primary"
              fontWeight={700}
              sx={{
                mt: 1,
              }}
            >
              Total Users: {users.length}
            </Typography>

          </Box>



          {/* ========================= */}
          {/* SEARCH */}
          {/* ========================= */}

          <TextField

            fullWidth

            placeholder="Search by name or email..."

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

            InputProps={{

              startAdornment: (

                <InputAdornment position="start">

                  <SearchIcon
                    color="action"
                  />

                </InputAdornment>

              ),

            }}

            sx={{
              mb: 4,
            }}

          />



          {/* ========================= */}
          {/* USERS */}
          {/* ========================= */}

          <Grid
            container
            spacing={3}
          >


            {/* NO USERS */}

            {filteredUsers.length === 0 && (

              <Grid
                item
                xs={12}
              >

                <Card
                  sx={{
                    textAlign: "center",
                    py: 6,
                    borderRadius: 3,
                  }}
                >

                  <CardContent>

                    <PeopleIcon
                      sx={{
                        fontSize: 70,
                        color: "primary.main",
                        mb: 2,
                      }}
                    />


                    <Typography
                      variant="h6"
                      fontWeight={700}
                    >
                      No Users Found
                    </Typography>


                    <Typography
                      color="text.secondary"
                      sx={{
                        mt: 1,
                      }}
                    >
                      There are no registered users yet.
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

            )}



            {/* USERS LIST */}

            {filteredUsers.map((user) => (

              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={user.id}
              >


                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 3,

                    transition: "0.3s",

                    "&:hover": {

                      transform:
                        "translateY(-5px)",

                    },

                  }}
                >


                  <CardContent>


                    {/* ICON */}

                    <PeopleIcon
                      sx={{
                        fontSize: 45,
                        color: "primary.main",
                      }}
                    />



                    {/* NAME */}

                    <Typography
                      variant="h6"
                      fontWeight={700}
                      sx={{
                        mt: 2,
                      }}
                    >

                      {user.name}

                    </Typography>



                    {/* EMAIL */}

                    <Typography
                      color="text.secondary"
                      sx={{
                        mt: 1,

                        wordBreak:
                          "break-word",

                      }}
                    >

                      {user.email}

                    </Typography>



                    {/* ROLE */}

                    <TextField

                      select

                      label="Role"

                      fullWidth

                      value={
                        user.role || "user"
                      }

                      onChange={(e) =>

                        handleRoleChange(

                          user.id,

                          e.target.value

                        )

                      }

                      sx={{
                        mt: 3,
                      }}

                    >


                      <MenuItem
                        value="user"
                      >

                        User

                      </MenuItem>



                      <MenuItem
                        value="admin"
                      >

                        Admin

                      </MenuItem>


                    </TextField>



                    {/* DELETE */}

                    <Button

                      fullWidth

                      color="error"

                      variant="outlined"

                      startIcon={
                        <DeleteIcon />
                      }

                      onClick={() =>

                        handleDelete(
                          user.id
                        )

                      }

                      sx={{
                        mt: 2,
                      }}

                    >

                      Delete User

                    </Button>


                  </CardContent>


                </Card>


              </Grid>

            ))}


          </Grid>


        </Container>


      </Box>


    </Box>

  );

}


export default AdminUsers;