import React, { Component } from 'react';
import './App.css';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../util/APIUtils';
import { ACCESS_TOKEN } from '../constants';
import Home from '../home/Home';
import Login from '../user/login/Login';
import Signup from '../user/signup/Signup';
import AppHeader from '../common/AppHeader';
import NotFound from '../common/NotFound';
import LoadingIndicator from '../common/LoadingIndicator';
import PrivateRoute from '../common/PrivateRoute';

import { Layout, notification } from 'antd';
import ToDoList from '../todolist/ToDoList';
import ToDoItem from '../todoitem/ToDoItem'
const { Content } = Layout;

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentUser: null,
      isAuthenticated: false,
      isLoading: false
    }
    this.handleLogout = this.handleLogout.bind(this);
    this.loadCurrentUser = this.loadCurrentUser.bind(this);
    this.handleLogin = this.handleLogin.bind(this);

    notification.config({
      placement: 'topRight',
      top: 70,
      duration: 3,
    });    
  }

  loadCurrentUser() {
    this.setState({
      isLoading: true
    });
    getCurrentUser()
    .then(response => {
      this.setState({
        currentUser: response,
        isAuthenticated: true,
        isLoading: false
      });
    }).catch(error => {
      this.setState({
        isLoading: false
      });
      localStorage.removeItem(ACCESS_TOKEN);  
    });
  }

  componentDidMount() {
    this.loadCurrentUser();
  }

  handleLogout(redirectTo="/", notificationType="success", description="You're successfully logged out.") {
    localStorage.removeItem(ACCESS_TOKEN);

    this.setState({
      currentUser: null,
      isAuthenticated: false
    });

    this.props.navigate(redirectTo);
    
    notification[notificationType]({
      message: 'To-Do App',
      description: description,
    });
  }

  handleLogin() {
    notification.success({
      message: 'To-Do App',
      description: "You're successfully logged in.",
    });
    this.loadCurrentUser();
    this.props.navigate("/");
  }

  render() {
    if(this.state.isLoading) {
      return <LoadingIndicator />
    }
    return (
        <Layout className="app-container">
          <AppHeader isAuthenticated={this.state.isAuthenticated} 
            currentUser={this.state.currentUser} 
            onLogout={this.handleLogout} />

          <Content className="app-content">
            <div className="container">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login onLogin={this.handleLogin} />} />
                <Route path="/signup" element={<Signup />} />
                <Route
                  path="/todolist"
                  element={
                    <PrivateRoute authenticated={this.state.isAuthenticated}>
                      <ToDoList handleLogout={this.handleLogout} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/todoitem"
                  element={
                    <PrivateRoute authenticated={this.state.isAuthenticated}>
                      <ToDoItem handleLogout={this.handleLogout} />
                    </PrivateRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </Content>
        </Layout>
    );
  }
}

function AppWithRouter(props) {
  const navigate = useNavigate();
  return <App {...props} navigate={navigate} />;
}

export default AppWithRouter;
