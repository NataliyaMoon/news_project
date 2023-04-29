import { Route, Routes } from "react-router-dom";
import { POST_ADD, NEWS_LIST, POST_VIEW } from "./constansts/routes";
import Layout from './components/Layout/Layout';
import Posts from './containers/Posts/Posts';
import AddPost from "./containers/AddPost/AddPost";
import SomePost from "./containers/SomePost/SomePost";


const App = () => (
  <>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Posts />} />
        <Route path={NEWS_LIST} element={<Posts />} />
        <Route path={POST_ADD} element={<AddPost/>} />
        <Route path={POST_VIEW } element={<SomePost/>} />
      </Route>
    </Routes>
  </>
);


export default App;