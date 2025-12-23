import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

import "./styles.css";

function TopBar({ currentUser, onLogout, onAddPhoto }) {
  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit" sx={{ flexGrow: 1 }}>
          Đỗ Huy Cường B22DCAT038
        </Typography>
        {currentUser ? (
          <div>
            <Button color="inherit" onClick={onAddPhoto} sx={{ mr: 2 }}>
              Thêm ảnh
            </Button>
            <Typography variant="body1" component="span" sx={{ mr: 2 }}>
              Xin chào, {currentUser.first_name} {currentUser.last_name}
            </Typography>
            <Button color="inherit" onClick={onLogout}>
              Đăng xuất
            </Button>
          </div>
        ) : (
          <div>
            <Button color="inherit" href="/login">
              Đăng nhập
            </Button>
            <Button color="inherit" href="/register">
              Đăng ký
            </Button>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
