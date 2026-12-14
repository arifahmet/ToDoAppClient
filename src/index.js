import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'antd/dist/reset.css';
import App from './app/App';
import registerServiceWorker from './registerServiceWorker';
import { BrowserRouter as Router } from 'react-router-dom';
import { ConfigProvider } from 'antd';

createRoot(document.getElementById('root')).render(
    <ConfigProvider theme={{ token: { colorBgLayout: '#FFFFFF' } }}>
        <Router>
            <App />
        </Router>
    </ConfigProvider>,
);

registerServiceWorker();
