import React from "react";
import RegistrationForm from "./RegistrationForm";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Course Registration System</h1>
        <p>Sign up for your favorite courses below</p>
      </header>
      <main>
        <RegistrationForm />
      </main>
    </div>
  );
}
