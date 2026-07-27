import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import MainRoute from './routes/MainRoute.jsx'
import { Provider } from 'react-redux'
import { myStore } from './Redux/Store.js'

createRoot(document.getElementById('root')).render(
    <Provider store={myStore}>
        <MainRoute/>
    </Provider>
)
