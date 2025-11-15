import { useContext, useEffect, useState } from "react"
import Login from "./components/Auth/Login"
import AdminDachbord from "./components/Deshbord/AdminDachbord"
import EmployeDeshbord from "./components/Deshbord/EmployeDeshbord"
import { AuthContext } from "./context/AuthProvide"


function App() {

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData]= useContext(AuthContext)


  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }

  }, [])


  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser("employee")
        setLoggedInUserData(employee)

        localStorage.setItem("loggedInUser", JSON.stringify({ role: 'employee' ,data:employee }))
      }
    } else {
      alert("envild credincails")
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {/* {user == "admin" ? <AdminDachbord /> :   < EmployeDeshbord />} */}
      {user === "admin" && <AdminDachbord changeUser={setUser} />}
      {user === "employee" && <EmployeDeshbord changeUser={setUser} data={loggedInUserData} />}

    </>
  )
}

export default App
