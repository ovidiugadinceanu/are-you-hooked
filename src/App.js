import { useState } from "react";
import users from "./fake_data";

const App = () => {
  const [filteredEmployees, setFilteredEmployees] = useState(users);
  const [isComplex, setIsComplex] = useState(true);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  // const [passError, setPassError] = useState("");
  const errors = ["Password must:"];

  const onSearch = (e) => {
    let value = e.target.value;
    let result = [];
    result = users.filter((item) => item.name.toLowerCase().includes(value));
    setFilteredEmployees(result);
  };
  const decreaseSalary = (id) => {
    let copyUsers = [...filteredEmployees];
    for (let i = 0; i < copyUsers.length; i++) {
      if (copyUsers[i].id === id) {
        copyUsers[i].salary -= 100;
      }
    }
    setFilteredEmployees(copyUsers);
  };
  const increaseSalary = (id) => {
    let copyUsers = [...filteredEmployees];
    for (let i = 0; i < copyUsers.length; i++) {
      if (copyUsers[i].id === id) {
        copyUsers[i].salary += 100;
      }
    }
    setFilteredEmployees(copyUsers);
  };

  const verifyPassword = (value) => {
    setPassword(value);

    if (value.length < 8) {
      errors.push(" be at least 8 characters &");
      setIsComplex(false);
    } else {
      setIsComplex(true);
    }

    if (value.search(/[a-z]/) < 0) {
      errors.push(" contain at least one lower case letter &");
      setIsComplex(false);
    }

    if (value.search(/[0-9]/) < 0) {
      errors.push(" contain at least one number &");
      setIsComplex(false);
    }

    if (value.search(/[A-Z]/) < 0) {
      errors.push(" contain at least one capital letter &");
      setIsComplex(false);
    }

    if (value.search(/[!@#$%^&*]/) < 0) {
      errors.push(" contain at least one special symbol.");
      setIsComplex(false);
    }

    const i = errors.length - 1;
    if (errors[i].slice(-1) === "&") {
      errors[i] = errors[i].replace(/&$/, ".");
      // errors[i] = errors[i].slice(0, -1);
      // errors.push(".");
    }

    setErrorMsg(errors);
  };

  const verifyConfirmPassword = (value) => {
    setConfirmPassword(value);
  };

  return (
    <>
      <header>
        <div className="container">
          <h1 className="logo">Are you Hooked?</h1>
        </div>
      </header>

      <section>
        <div className="container">
          {password !== confirmPassword && (
            <p className="error">Passwords do not match</p>
          )}
          {isComplex === false && <p className="error">{errorMsg}</p>}

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => verifyPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Verify your password"
            value={confirmPassword}
            onChange={(e) => verifyConfirmPassword(e.target.value)}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>
                  <input
                    type="text"
                    placeholder="Name..."
                    onChange={onSearch}
                  />
                </th>
                <th>Age</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <th>{employee.id}</th>
                  <td>{employee.name}</td>
                  <td>{employee.age}</td>
                  <td>
                    <button onClick={() => decreaseSalary(employee.id)}>
                      -
                    </button>
                    <span>{employee.salary}</span>
                    <button onClick={() => increaseSalary(employee.id)}>
                      +
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>
            API provided by{" "}
            <a href="http://www.dummy.restapiexample.com/">
              Dummy sample REST API
            </a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default App;
