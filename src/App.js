import './App.css';

import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

import UploadPhoto from "./components/UploadPhoto";
import { useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';

const App = (props) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [photoRefreshKey, setPhotoRefreshKey] = useState(0);

  //Load user trong sessionStorage
  useEffect(() => {
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('currentUser');
  };

  const handleAddPhoto = () => {
    setUploadDialogOpen(true);
  };

  const handleUploadSuccess = () => {
    alert("Upload ảnh thành công!");
    setPhotoRefreshKey(prev => prev + 1);
  };

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar 
              currentUser={currentUser} 
              onLogout={handleLogout} 
              onAddPhoto={handleAddPhoto}
            />
          </Grid>
          <div className="main-topbar-buffer" />

          {currentUser && (
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                <UserList />
              </Paper>
            </Grid>
          )}

          <Grid item sm={currentUser ? 9 : 12}>
            <Paper className="main-grid-item">
              <Routes>
                {/* ROUTE LOGIN */}
                <Route
                  path="/login"
                  element={
                    currentUser ?
                      <Navigate to={`/users/${currentUser._id}`} /> :
                      <Login onLogin={handleLogin} />
                  }
                />

                <Route
                  path="/register"
                  element={
                    <Register/>
                  }
                />

              
                {/* route cần login */}
                <Route
                  path="/users/:userId"
                  element={currentUser ? <UserDetail currentUser={currentUser} /> : <Navigate to="/login" />}
                />
                <Route
                  path="/photos/:userId"
                  element={currentUser ? <UserPhotos currentUser={currentUser} photoRefreshKey={photoRefreshKey}/> : <Navigate to="/login" />}
                />

                {/* route mặc định */}
                <Route
                  path="/"
                  element={<Navigate to={currentUser ? `/users/${currentUser._id}` : "/login"} />}
                />
              </Routes>
            </Paper>
          </Grid>
        </Grid>

        {/* Upload Photo Dialog */}
        {currentUser && (
          <UploadPhoto
          open={uploadDialogOpen}
          onClose={() => setUploadDialogOpen(false)}
          onUploadSuccess={handleUploadSuccess}
          currentUserId={currentUser._id}
        />
)}
      </div>
    </Router>
  );
}

export default App;
