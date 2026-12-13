import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import 'antd/dist/reset.css';
import App from './app/App';
import registerServiceWorker from './registerServiceWorker';
import { BrowserRouter as Router } from 'react-router-dom';
import { ConfigProvider } from 'antd';

ReactDOM.render(
    <ConfigProvider theme={{ token: { colorBgLayout: '#FFFFFF' } }}>
        <Router>
            <App />
        </Router>
    </ConfigProvider>,
    document.getElementById('root')
);

registerServiceWorker();
