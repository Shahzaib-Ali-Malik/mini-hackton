import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Mainlayout from '../layout/Mainlayout'
import FlashCard from '../pages/FlashCard'
import QuizCard from '../pages/QuizCard'

const MainRoute = () => {

    const router = createBrowserRouter([
        {
            path:"/",
            element:<Mainlayout/>,
            children:[
                {
                    path:"",
                    element:<FlashCard/>,
                },
                {
                    path:"quiz",
                    element:<QuizCard/>,
                }
            ]
        }
    ])

  return <RouterProvider router={router}/>
}

export default MainRoute