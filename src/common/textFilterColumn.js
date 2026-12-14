import { Button, Input, Space } from 'antd';

export default function textFilterColumn(title, dataIndex, placeholder) {
  return {
    title,
    dataIndex,
    key: dataIndex,
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }} onKeyDown={event => event.stopPropagation()}>
        <Input
          autoFocus
          placeholder={placeholder}
          value={selectedKeys[0] || ''}
          onChange={event => setSelectedKeys(event.target.value ? [event.target.value] : [])}
          onPressEnter={() => confirm()}
        />
        <Space style={{ marginTop: 8 }}>
          <Button type="primary" size="small" onClick={() => confirm()}>
            Search
          </Button>
          <Button size="small" onClick={() => clearFilters?.()}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    onFilter: (value, record) =>
      String(record[dataIndex] ?? '').toLowerCase().startsWith(String(value).toLowerCase()),
  };
}
