// 匯入 Vue
import { createApp } from 'vue';

// 匯入 Framework7
import Framework7 from 'framework7/lite-bundle';

// 匯入 Framework7-Vue 外掛
import Framework7Vue, { registerComponents } from 'framework7-vue/bundle';

// 匯入 Framework7 樣式
import 'framework7/css/bundle';

// 匯入圖示與應用程式自訂樣式
import '../css/icons.css';
import '../css/app.scss';

// 匯入 App 元件
import App from '../components/app.vue';

// 初始化 Framework7-Vue 外掛
Framework7.use(Framework7Vue);

// 初始化 App
const app = createApp(App);

// 註冊 Framework7 Vue 元件
registerComponents(app);

// 掛載應用程式
app.mount('#app');
