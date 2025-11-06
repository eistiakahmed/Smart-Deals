import { createBrowserRouter } from 'react-router';
import MainLayouts from '../Layouts/MainLayouts';
import Home from '../Pages/Home';
import AllProducts from '../Pages/AllProducts';
import MyProducts from '../Pages/MyProducts';
import MyBids from '../Pages/MyBids';
import CreateProduct from '../Pages/CreateProduct';
import ProductDetails from '../Pages/ProductDetails';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import PrivateRouter from '../PrivateRouter/PrivateRouter';
import UpdateProduct from '../Pages/UpdateProduct';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayouts />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/allProducts',
        element: <AllProducts />,
        loader: () => fetch('http://localhost:3000/deals'),
      },
      {
        path: '/myProducts',
        element: (
          <PrivateRouter>
            <MyProducts />
          </PrivateRouter>
        ),
      },
      {
        path: '/myBids',
        element: (
          <PrivateRouter>
            <MyBids />
          </PrivateRouter>
        ),
      },
      {
        path: '/createProduct',
        element: (
          <PrivateRouter>
            <CreateProduct />
          </PrivateRouter>
        ),
      },
      {
        path: '/productDetails/:id',
        element: (
          <PrivateRouter>
            <ProductDetails />
          </PrivateRouter>
        ),
        loader: ({ params }) => fetch(`http://localhost:3000/deals/${params.id}`),
      },
      {
        path: '/UpdateProduct/:id',
        element: <UpdateProduct />
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
    ],
  },
]);