import React from "react";
import { LoginAdmin } from "../../pages/Admin";
import "./AdminLayout.scss";

export function AdminLayout(props) {
  const { children } = props;
  const auth = null; // Placeholder for authentication logic

  if (!auth) return <LoginAdmin />;

  return (
    <div>
      <p>Admin Layout</p>
      {children}
    </div>
  );
}
