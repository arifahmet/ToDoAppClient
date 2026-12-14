import React, { Component } from 'react';
import { useLocation } from 'react-router-dom';
import { getAllToDoItems, createToDoItem, deleteToDoItem,createDependency, completeToDoItem } from '../util/APIUtils';
import LoadingIndicator from '../common/LoadingIndicator';
import textFilterColumn from '../common/textFilterColumn';
import { Collapse, Layout, Form, Input, Button, notification, DatePicker, Select, Table } from 'antd';
const FormItem = Form.Item;
const {Content} = Layout;
const Option = Select.Option;
const Panel = Collapse.Panel;

class ToDoItem extends Component {
    constructor(props) {
        super(props);
        const {toDoListId, toDoListName} = props.location.state;
        this.state = {
            ToDoItems: [],
            isLoading : false,
            name: '',
            deadline: '',
            toDoListName:toDoListName,
            toDoListId: toDoListId,
            selectedItem: '',
            selectedDependency: ''
        };
        this.loadToDoItems = this.loadToDoItems.bind(this);
        this.createTable = this.createTable.bind(this);
        this.handleAddToDoItem = this.handleAddToDoItem.bind(this);
        this.handleInputChange = this.handleInputChange.bind(this);
        this.handleDeleteToDoItem = this.handleDeleteToDoItem.bind(this);
        this.onDateTimeChange = this.onDateTimeChange.bind(this);
        this.handleAddDependency = this.handleAddDependency.bind(this);
        this.loadDependencyForm = this.loadDependencyForm.bind(this);
        this.handleSelectedItem = this.handleSelectedItem.bind(this);
        this.handleSelectedDependency = this.handleSelectedDependency.bind(this);
    }
    componentDidMount() {
        this.loadToDoItems();
    }

    onDateTimeChange(date, dateString){
        
        this.setState({
            deadline: dateString
        });
    }
    loadToDoItems(){
        this.setState({
            isLoading: true
          });
        let promise;
        promise = getAllToDoItems(this.state.toDoListId);

        if(!promise) {
            return;
        }
        promise            
        .then(response => {
            this.setState({
                ToDoItems: response,
                isLoading : false
            })
        }).catch(error => {
            this.setState({
                isLoading : false
            })
        });
    }
    createTable(ToDoItems){
        const data = (ToDoItems || []).map(toDoItem => ({
            ...toDoItem,
            dependencies: (toDoItem.dependencies || []).map((dependency, index) => ({
                ...dependency,
                key: `${toDoItem.id}-${dependency.id ?? index}`,
            })),
        }));
        const dependencyColumns = [
            {
                ...textFilterColumn('Name', 'name', 'Search with Name'),
                sorter: (a, b) => a.name.localeCompare(b.name),
            },
            {
                ...textFilterColumn('Deadline', 'deadline', 'Search with Deadline'),
                sorter: (a, b) => String(a.deadline || '').localeCompare(String(b.deadline || '')),
            },
            {
                ...textFilterColumn('Status', 'status', 'Search with Status'),
                sorter: (a, b) => String(a.status || '').localeCompare(String(b.status || '')),
            },
        ];
        const columns = [
            ...dependencyColumns,
            {
                title: 'Actions',
                key: 'actions',
                render: (_, toDoItem) => (
                    <div>
                        <Button type="primary" onClick={() => this.handleCompleteToDoItem(toDoItem.id)}>
                            Complete
                        </Button>
                        <Button danger onClick={() => this.handleDeleteToDoItem(toDoItem.id)}>
                            Delete
                        </Button>
                    </div>
                ),
            },
        ];

        return (
            <Table
                rowKey="id"
                dataSource={data}
                columns={columns}
                pagination={{ pageSize: 10 }}
                expandable={{
                    rowExpandable: record => record.dependencies.length > 0,
                    expandedRowRender: record => (
                        <div style={{ padding: 20 }}>
                            <h4>To-Do Item Dependencies</h4>
                            <Table
                                rowKey="key"
                                dataSource={record.dependencies}
                                columns={dependencyColumns}
                                pagination={{ pageSize: 3 }}
                            />
                        </div>
                    ),
                }}
            />
        );
    }
    handleAddToDoItem(){
        const createRequest = {
            name: this.state.name.value,
            deadline: this.state.deadline,
            toDoListId: this.state.toDoListId
        };
        
        createToDoItem(createRequest)
        .then(response => {
            notification.success({
                message: 'To-Do App',
                description: "You're successfully added new To-Do List.",
            });
            this.setState ( {
                ToDoItems: [],
                name: '',
                deadline: ''
            });
            this.loadToDoItems();
        }).catch(error => {
            notification.error({
                message: 'To-Do App',
                description: 'Sorry! Something went wrong. Please try again!'
            });
        });
    }

    handleAddDependency(){
        const createRequest = {
            toDoItemId: this.state.selectedItem,
            dependencyId: this.state.selectedDependency
        };
        
        createDependency(createRequest)
        .then(response => {
            notification.success({
                message: 'To-Do App',
                description: "You're successfully added new Dependency.",
            });
            this.setState ( {
                selectedItem:'',
                selectedDependency:''
            });
            this.loadToDoItems();
        }).catch(error => {
            notification.error({
                message: 'To-Do App',
                description: error.message
            });
        });
    }
    handleDeleteToDoItem(id){
        
        deleteToDoItem(id)
        .then(response => {
            notification.success({
                message: 'To-Do App',
                description: response.message,
            });
            this.loadToDoItems();
        }).catch(error => {
            notification.error({
                message: 'To-Do App',
                description:  'Sorry! Something went wrong. Please try again!'
            });
        });
    }

    handleInputChange(event, validationFun) {
        const target = event.target;
        const inputName = target.name;        
        const inputValue = target.value;

        this.setState({
            [inputName] : {
                value: inputValue,
                ...validationFun(inputValue)
            }
        });
    }
    handleCompleteToDoItem(id){
        
        completeToDoItem(id)
        .then(response => {
            notification.success({
                message: 'To-Do App',
                description: response.message,
            });
            this.loadToDoItems();
        }).catch(error => {
            
            notification.error({
                message: 'To-Do App',
                description:  error.message
            });
        });
    }
    validateName = (name) => {
        if(name.length < 3) {
            return {
                validateStatus: 'error',
                errorMsg: `Name is too short (Minimum 3 characters needed.)`
            }
        } else if (name.length > 64) {
            return {
                validationStatus: 'error',
                errorMsg: `Name is too long (Maximum 64 characters allowed.)`
            }
        } else {
            return {
                validateStatus: 'success',
                errorMsg: null,
              };            
        }
    }
    handleSelectedItem(value){
        this.setState({
            selectedItem: value
        })
    }
    handleSelectedDependency(value){
        this.setState({
            selectedDependency: value
        })
    }
    loadDependencyForm(){
        let option = this.state.ToDoItems.map(item =>
            
                <Option key={item.id.toString()} value={item.id}>{item.name}</Option>
            );
        return <div>
            <Form layout="inline" onFinish={this.handleAddDependency}>
                        <FormItem 
                            label="Item Name">
            <Select
            showSearch
            style={{ width: 200 }}
            placeholder="Select a item"
            optionFilterProp="children"
            onChange={this.handleSelectedItem}
            filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            >
            { option
            }
        </Select>
        </FormItem>
        <FormItem label="Dependency Name">
        <Select
            showSearch
            style={{ width: 200 }}
            placeholder="Select a item"
            optionFilterProp="children"
            onChange={this.handleSelectedDependency}
            filterOption={(input, option) => option.props.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            >
            { option
            }
        </Select>
        </FormItem>
        <FormItem>
            <Button type="primary"
                size="large" 
                htmlType="submit"
                disabled={!(this.state.selectedItem !== '' && this.state.selectedDependency !=='')}
                >Add Dependency</Button>
        </FormItem>
        </Form>
        </div>;
    }
    render() {
        if(this.state.isLoading) {
            return <LoadingIndicator />
          }
        let table = this.createTable(this.state.ToDoItems);
        let dependecyForm = this.loadDependencyForm();
        return(
        <Layout>
            <h1 className="page-title">{this.state.toDoListName} To-Do Items</h1>
            <Collapse bordered={false} defaultActiveKey={['1']}>
            <Panel header="Add To-Do Item" key="1">
                <Layout>
                    <Content>
                        <Form layout="inline" onFinish={this.handleAddToDoItem}>
                            <FormItem 
                                label="Item Name"
                                validateStatus={this.state.name.validateStatus}
                                help={this.state.name.errorMsg}>
                                <Input 
                                    size="large"
                                    name="name"
                                    autoComplete="off"
                                    placeholder="To-Do Item Name"
                                    value={this.state.name.value} 
                                    onChange={(event) => this.handleInputChange(event, this.validateName)} />    
                            </FormItem>
                            <FormItem  label="Deadline"> 
                            <DatePicker size="large" onChange={this.onDateTimeChange} />   
                            </FormItem>
                            <FormItem>
                                <Button type="primary"
                                    size="large" 
                                    htmlType="submit"
                                    disabled={!(this.state.name.validateStatus === 'success' && this.state.deadline !=='')}>Add ToDo Item</Button>
                            </FormItem>
                        </Form>
                    </Content>
                </Layout>
            </Panel>
            <Panel header="Add To-Do Item Dependency" key="2">
                <Layout>
                    <Content>
                        {dependecyForm}
                    </Content>
                </Layout>
            </Panel>
            </Collapse>
            <br/>
            <Layout>
                <Content>
                    <div id="divTable">{table}</div>
                    <div style={{ textAlign: "center" }}>
                        <em>Tip: Hold shift when sorting to multi-sort!</em>
                    </div>
                </Content>
            </Layout>
       </Layout>
    );
    }
}

function ToDoItemWithLocation(props) {
    const location = useLocation();
    return <ToDoItem {...props} location={location} />;
}

export default ToDoItemWithLocation;