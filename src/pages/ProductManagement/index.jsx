import { Tabs } from 'antd';
import ProductPage from './Products/ProductPage';
import OrderPage from './Orders/OrderPage';
import Dashboard from './Dashboard/Dashboard';

const { TabPane } = Tabs;

export default () => (
  <Tabs defaultActiveKey="1">
    <TabPane tab="Quản lý sản phẩm" key="1">
      <ProductPage />
    </TabPane>
    <TabPane tab="Quản lý đơn hàng" key="2">
      <OrderPage />
    </TabPane>
    <TabPane tab="Dashboard" key="3">
      <Dashboard />
    </TabPane>
  </Tabs>
);
