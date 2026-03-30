import login from "@/views/login/login.vue"
import canvass from "@/views/setting/canvass.vue";


const routes = [
    {
        path: "/login",
        name: "login",
        component: login,
    },
    {
        path: '/canvass',
        name: 'canvass',
        component: canvass,
        meta: {text: '施工区域', icon: "Clock"}
    },
];

export default routes;
