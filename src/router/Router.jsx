import { Children } from "react";
import {createBrowserRouter, Router} from 'react-router-dom'
import App from "../App";
import HomePage from "../pages/HomePage/HomePage";
import AboutPage from "../pages/AboutPage/AboutPage";
import Productdetail from "../pages/Productdetails/Productdetails";
const my_router = createBrowserRouter(
    [
        {
            element : <App/>,
            children: [
                {
                    path: '/',
                    element: <HomePage/>
                },
                {
                    path: '/about',
                    element: <AboutPage/>
                }, {
                    path: '/product/:id',
                    element: <Productdetail/>
                },
            ]
        }
    ]
)
export default my_router;