import { Outlet } from 'react-router-dom';

const Home = () => {
  return (
    <div className='container mx-auto'>
      <div>Home</div>
      <Outlet />
    </div>
  );
}

export default Home;
