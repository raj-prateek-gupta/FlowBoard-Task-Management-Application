import { Navigate, Route, Routes } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import BoardsPage from './pages/BoardsPage';
import BoardDetails from './pages/BoardDetails';

function App() {

  return (
    <>

      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<Navigate to='/boards' replace />} />
          <Route path='/boards' element={<BoardsPage />} />
          <Route path='/boards/:boardId' element={<BoardDetails />} />
        </Route >
      </Routes>

    </>
  )
}

export default App;
