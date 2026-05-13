import { BrowserRouter, Route, Routes } from "react-router";
import NabBar from "./NabBar";
import Body from "./Body";
import Profile from "./Profile";
import Login from "./Login";
import Feed from "./Feed";
function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="login" element={<Login />} />
            <Route path="profile" element={<Profile />} />
            <Route path="feed" element={<Feed />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
