
import React, { useState } from "react";

async function saveContact(name: string, company: string) {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, company }),
    }
  );

  if (!response.ok) {
    throw new Error("Something went wrong");
  }

  return response.json();
}

interface Props {
  onNext: (name: string, company: string) => void;
}

function Login(props: Props) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [loading,setLoading] =useState(false)
  const [errorMessage , setErrorMessage] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !company.trim()) {
  setErrorMessage("Please enter your name and company.");
  return;
}

    setLoading(true)

    try {
      const result = await saveContact(name, company);
      console.log(result);

      // Notify App only after the request succeeds
      props.onNext(name, company);
    } catch (error) {
      setErrorMessage("Something went brong.Please try again")
      console.error(error);
    }finally {
      setLoading(false)
    }

  }

  return (
    <form
      className="login-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          placeholder="Enter your company"
        />
      </div>

      <button type="submit" disabled={loading}>
      {loading ? "Sending..." : "Continue"}
      </button>
      {errorMessage && <p>{errorMessage}</p>}
    </form>
  );
}

export default Login;
