import { Box } from '@mui/material';
import './App.css';
import MenuAppBar from './components/Header';
import Post from './components/Post';
function App() {
  return (
    <>
    <MenuAppBar/> 
    <Box mt={4}> 
        <Post />
      </Box>
    </>
    
  );
}

export default App;
