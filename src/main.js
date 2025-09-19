import { createApp } from 'vue'
import App from './App.vue'
import './assets/global.css'
import { plugin, defaultConfig } from '@formkit/vue'
import '@formkit/themes/genesis'
import router from './router'
import VueAwesomePaginate from "vue-awesome-paginate";
import "vue-awesome-paginate/dist/style.css";


const app = createApp(App)
app.use(router)
app.use(plugin, defaultConfig)
app.use(VueAwesomePaginate);
app.mount('#app')

//createApp(App).use(router).use(VueFormulate).mount('#app')
