import { Navigate, Route, Routes } from "react-router";
import { ProtectedRoute, PublicOnlyRoute } from "./components/RouteGuards.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";
import Home from "./pages/Home.jsx";
import SignUp from "./pages/SignUp.jsx";
import SignIn from "./pages/SignIn.jsx";
import Welcome from "./pages/Welcome.jsx";

export default function App () {
  return (
    <Routes>
      <Route element={<ProtectedRoute/>}>
        <Route path="/" element={<Home></Home>}></Route>
      </Route>
      <Route element={<PublicOnlyRoute/>}>
        <Route element={<AuthLayout />}>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/welcome" element={<Welcome />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />}></Route>
    </Routes>
  );
}
